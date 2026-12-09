import { useState } from 'react'
import clsx from 'clsx'
import { Alert, Badge, Button, Card, Input } from './components'

const discos = [
  { id: 1, titulo: 'Maré Alta', artista: 'Banda Sol de Madureira', preco: 89.9, cor: 'bg-chiclete', status: 'success', rotulo: 'Em estoque', card: 'highlight' },
  { id: 2, titulo: 'Noites de Feira', artista: 'Trio Caramujo', preco: 129.9, cor: 'bg-gema', status: 'warning', rotulo: 'Último disco', card: 'elevated' },
  { id: 3, titulo: 'Asfalto Quente', artista: 'Os Fuscas Azuis', preco: 159.0, cor: 'bg-folha', status: 'danger', rotulo: 'Esgotado', card: 'default' },
]

function Vinil({ cor, tocando }) {
  return (
    <div className="flex h-48 items-center justify-center border-b-2 border-tinta bg-cobalto">
      <div
        className={clsx(
          'flex h-36 w-36 items-center justify-center rounded-full border-2 border-tinta bg-tinta',
          tocando && 'motion-safe:animate-[spin_2.5s_linear_infinite]',
        )}
        style={{
          backgroundImage:
            'repeating-radial-gradient(circle, #000 0 3px, #2a2a2a 3px 4px)',
        }}
      >
        <div className={clsx('relative h-14 w-14 rounded-full border-2 border-tinta', cor)}>
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilas" />
          <span className="absolute left-2 top-2 h-2 w-4 rounded-full bg-white/70" />
        </div>
      </div>
    </div>
  )
}

function Secao({ titulo, descricao, children }) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{titulo}</h2>
        {descricao && <p className="mt-1 max-w-prose text-tinta/70">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

export default function App() {
  const [tocando, setTocando] = useState(null)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [erros, setErros] = useState({})
  const [resultado, setResultado] = useState(null)
  const [alertas, setAlertas] = useState(['success', 'error', 'warning'])

  function validar() {
    const novosErros = {}
    if (nome.trim().length < 3) novosErros.nome = 'Digite pelo menos 3 letras.'
    if (!/^\S+@\S+\.\S+$/.test(email)) novosErros.email = 'Use o formato nome@dominio.com.'
    return novosErros
  }

  function handleSubmit(e) {
    e.preventDefault()
    const novosErros = validar()
    setErros(novosErros)
    setResultado(Object.keys(novosErros).length === 0 ? 'success' : 'error')
  }

  function fecharAlerta(variante) {
    setAlertas((atuais) => atuais.filter((v) => v !== variante))
  }

  return (
    <div className="min-h-screen pb-20">
      <header className="border-b-4 border-tinta bg-cobalto">
        <div className="relative mx-auto max-w-6xl px-6 pb-14 pt-12">
          <h1 className="text-6xl font-extrabold leading-[0.9] tracking-tighter text-gema sm:text-8xl">
            Vinil
            <br />
            do Bairro
          </h1>
          <p className="mt-6 max-w-md text-lg font-medium text-white">
            Discos usados, garimpados toda semana. Esta vitrine foi montada com a nossa biblioteca de
            componentes em Tailwind.
          </p>
          <div className="absolute right-6 top-10 hidden h-36 w-36 rotate-12 items-center justify-center rounded-full border-2 border-tinta bg-chiclete p-4 text-center text-sm font-extrabold leading-tight shadow-duro sm:flex">
            Button, Badge, Input, Card e Alert
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-6 pt-12">
        <Secao titulo="Discos da semana" descricao="Clique em ouvir prévia para tocar o disco.">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {discos.map((d) => {
              const esgotado = d.status === 'danger'
              const estaTocando = tocando === d.id
              return (
                <Card
                  key={d.id}
                  variant={d.card}
                  media={<Vinil cor={d.cor} tocando={estaTocando} />}
                  title={d.titulo}
                  subtitle={d.artista}
                  footer={
                    <>
                      <Badge variant={d.status}>{d.rotulo}</Badge>
                      <Button
                        size="sm"
                        variant={estaTocando ? 'secondary' : 'primary'}
                        disabled={esgotado}
                        onClick={() => setTocando(estaTocando ? null : d.id)}
                        className="ml-auto"
                      >
                        {estaTocando ? 'Pausar' : 'Ouvir prévia'}
                      </Button>
                    </>
                  }
                >
                  <span className="text-2xl font-extrabold">
                    {d.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                </Card>
              )
            })}
          </div>
        </Secao>

        <Secao
          titulo="Avise quando chegar disco novo"
          descricao="Exemplo de validação de dados com o componente Input."
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="max-w-lg space-y-5 rounded-2xl border-2 border-tinta bg-white p-6 shadow-duro-lg"
          >
            <Input
              label="Nome"
              placeholder="Ex.: Joaquim"
              value={nome}
              onChange={(e) => {
                setNome(e.target.value)
                setErros((atual) => ({ ...atual, nome: undefined }))
              }}
              error={erros.nome}
            />
            <Input
              label="E-mail"
              type="email"
              placeholder="nome@dominio.com"
              helperText="Mandamos no máximo um e-mail por semana."
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setErros((atual) => ({ ...atual, email: undefined }))
              }}
              error={erros.email}
            />
            <Button type="submit" variant="secondary" size="lg" fullWidth>
              Entrar na lista
            </Button>
            {resultado === 'success' && (
              <Alert variant="success" title="Você entrou na lista">
                Valeu, {nome}! Avisamos quando o próximo lote chegar.
              </Alert>
            )}
            {resultado === 'error' && (
              <Alert variant="error" title="Confira os campos">
                Corrija o que está marcado em vermelho e tente de novo.
              </Alert>
            )}
          </form>
        </Secao>

        <Secao titulo="Peças da biblioteca" descricao="Todas as variações, controladas por props.">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border-2 border-tinta bg-white p-6">
              <h3 className="text-xl font-extrabold">Button</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="success">Success</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="outline">Outline</Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" variant="outline">sm</Button>
                <Button size="md" variant="outline">md</Button>
                <Button size="lg" variant="outline">lg</Button>
              </div>
              <h3 className="pt-4 text-xl font-extrabold">Badge</h3>
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
                <Badge variant="primary" rounded={false}>Quadrado</Badge>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-extrabold">Alert</h3>
              {alertas.includes('success') && (
                <Alert variant="success" onClose={() => fecharAlerta('success')}>
                  Pedido confirmado. O disco sai amanhã.
                </Alert>
              )}
              {alertas.includes('error') && (
                <Alert variant="error" onClose={() => fecharAlerta('error')}>
                  Não conseguimos processar o pagamento. Confira os dados do cartão.
                </Alert>
              )}
              {alertas.includes('warning') && (
                <Alert variant="warning" onClose={() => fecharAlerta('warning')}>
                  Esse disco tem um risco leve no lado B.
                </Alert>
              )}
              {alertas.length < 3 && (
                <Button variant="outline" size="sm" onClick={() => setAlertas(['success', 'error', 'warning'])}>
                  Mostrar todos os alertas
                </Button>
              )}
            </div>
          </div>
        </Secao>
      </main>
    </div>
  )
}
