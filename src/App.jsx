import { useState } from 'react'
import { Alert, Badge, Button, Card, Input } from './components'

const produtos = [
  { id: 1, nome: 'Teclado mecânico', preco: 349.9, status: 'success', rotulo: 'Em estoque' },
  { id: 2, nome: 'Mouse sem fio', preco: 129.9, status: 'warning', rotulo: 'Últimas unidades' },
  { id: 3, nome: 'Monitor 27"', preco: 1599.0, status: 'danger', rotulo: 'Esgotado' },
]

function Secao({ titulo, children }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">{titulo}</h2>
      {children}
    </section>
  )
}

export default function App() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [erros, setErros] = useState({})
  const [resultado, setResultado] = useState(null)
  const [alertas, setAlertas] = useState(['success', 'error', 'warning'])

  function validar() {
    const novosErros = {}
    if (nome.trim().length < 3) novosErros.nome = 'Digite pelo menos 3 caracteres.'
    if (!/^\S+@\S+\.\S+$/.test(email)) novosErros.email = 'Use um e-mail no formato nome@dominio.com.'
    return novosErros
  }

  function handleSubmit(e) {
    e.preventDefault()
    const novosErros = validar()
    setErros(novosErros)
    setResultado(Object.keys(novosErros).length === 0 ? 'success' : 'error')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-6">
          <h1 className="text-2xl font-bold text-slate-900">Biblioteca UI com Tailwind CSS</h1>
          <p className="mt-1 text-sm text-slate-500">
            Componentes reutilizáveis (Button, Badge, Input, Card e Alert) com variações via props.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <Secao titulo="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Salvar</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="success">Confirmar pedido</Button>
            <Button variant="danger">Excluir conta</Button>
            <Button variant="outline">Ver detalhes</Button>
            <Button disabled>Desabilitado</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Pequeno</Button>
            <Button size="md">Médio</Button>
            <Button size="lg">Grande</Button>
          </div>
        </Secao>

        <Secao titulo="Badge">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Padrão</Badge>
            <Badge variant="primary">Novo</Badge>
            <Badge variant="success">Ativo</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="danger">Bloqueado</Badge>
            <Badge variant="primary" rounded={false}>
              v1.0
            </Badge>
          </div>
        </Secao>

        <Secao titulo="Input + validação de dados">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="max-w-md space-y-4 rounded-xl border border-slate-200 bg-white p-6"
          >
            <Input
              label="Nome"
              placeholder="Ex.: Maria Silva"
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
              helperText="Usaremos só para contato."
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setErros((atual) => ({ ...atual, email: undefined }))
              }}
              error={erros.email}
            />
            <Input label="Campo desabilitado" value="Somente leitura" disabled readOnly />
            <Button type="submit" fullWidth>
              Enviar cadastro
            </Button>
            {resultado === 'success' && (
              <Alert variant="success" title="Cadastro enviado">
                Obrigado, {nome}! Seus dados são válidos.
              </Alert>
            )}
            {resultado === 'error' && (
              <Alert variant="error" title="Não foi possível enviar">
                Corrija os campos destacados e tente de novo.
              </Alert>
            )}
          </form>
        </Secao>

        <Secao titulo="Card (refatorado com Tailwind)">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((p, i) => (
              <Card
                key={p.id}
                title={p.nome}
                subtitle={p.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                variant={i === 0 ? 'highlight' : i === 1 ? 'elevated' : 'default'}
                footer={
                  <>
                    <Badge variant={p.status}>{p.rotulo}</Badge>
                    <Button
                      size="sm"
                      variant={p.status === 'danger' ? 'outline' : 'primary'}
                      disabled={p.status === 'danger'}
                      className="ml-auto"
                    >
                      Comprar
                    </Button>
                  </>
                }
              >
                Produto de exemplo usando os componentes Card, Badge e Button juntos.
              </Card>
            ))}
          </div>
        </Secao>

        <Secao titulo="Alert (desafio)">
          <div className="max-w-2xl space-y-3">
            {alertas.includes('success') && (
              <Alert variant="success" onClose={() => setAlertas((a) => a.filter((v) => v !== 'success'))}>
                Seu perfil foi atualizado.
              </Alert>
            )}
            {alertas.includes('error') && (
              <Alert variant="error" onClose={() => setAlertas((a) => a.filter((v) => v !== 'error'))}>
                Não conseguimos salvar as alterações. Verifique sua conexão e tente de novo.
              </Alert>
            )}
            {alertas.includes('warning') && (
              <Alert variant="warning" onClose={() => setAlertas((a) => a.filter((v) => v !== 'warning'))}>
                Sua assinatura vence em 3 dias.
              </Alert>
            )}
            {alertas.length < 3 && (
              <Button variant="outline" size="sm" onClick={() => setAlertas(['success', 'error', 'warning'])}>
                Mostrar todos os alertas
              </Button>
            )}
          </div>
        </Secao>
      </main>
    </div>
  )
}
