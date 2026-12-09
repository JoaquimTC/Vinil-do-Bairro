# Vinil do Bairro · Biblioteca UI com Tailwind CSS

Biblioteca de componentes React reutilizáveis (**Button**, **Badge**, **Input**, **Card** e **Alert**), estilizados só com Tailwind CSS. As variações visuais vêm de props.

Para mostrar os componentes funcionando juntos, a página de demonstração é a vitrine da **Vinil do Bairro**, uma loja fictícia de discos usados. O visual imita um cartaz de rua: cores fortes, contorno preto grosso e sombra "dura", como um adesivo colado. Nos cards, o disco gira quando você clica em **Ouvir prévia**.

### Identidade visual

As cores e as sombras foram registradas como tokens no `tailwind.config.js`, então viram classes como `bg-cobalto` e `shadow-duro`:

| Token | Cor | Uso |
|---|---|---|
| `cobalto` | `#2D3DF5` | topo da página, botão primary |
| `gema` | `#FFD23F` | título, botão secondary, card em destaque, warning |
| `chiclete` | `#FF5FA2` | adesivo do topo, anel de foco |
| `folha` | `#1FBF75` | success |
| `tomate` | `#F2412C` | danger e error |
| `lilas` | `#ECE8FF` | fundo da página |
| `tinta` | `#000000` | contornos, sombras e texto |

A fonte é a [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), carregada pelo Google Fonts no `index.html`. As animações respeitam a preferência de "reduzir movimento" do sistema (`motion-safe:`).

Feita com **React + Vite + Tailwind CSS v3**. Usa `clsx` para juntar as classes dinâmicas.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Estrutura

```
src/
├── components/
│   ├── Alert.jsx    # Parte 3 – variantes success, error e warning
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── Card.jsx     # refatorado para usar só classes do Tailwind
│   ├── Input.jsx
│   └── index.js     # exporta todos os componentes
├── App.jsx          # vitrine da Vinil do Bairro com todos os componentes
├── index.css        # diretivas @tailwind + estilo base do body
└── main.jsx         # importa o index.css
tailwind.config.js   # content aponta para ./src/**/* + cores, fonte e sombras
postcss.config.js
```

## Parte 1 – Instalação e configuração do Tailwind

```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

`tailwind.config.js`, com a diretiva `content` apontando para a pasta `src`:

```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

`src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

O `index.css` é importado no `main.jsx` com `import './index.css'`.

O formulário "Avise quando chegar disco novo" valida os dados: o nome precisa de pelo menos 3 caracteres e o e-mail precisa ter um formato válido. Os erros aparecem no próprio `Input` através da prop `error` e somem quando a pessoa volta a digitar no campo.

## Parte 2 – Componentes

Cada componente guarda as variações num objeto (`variants`) e escolhe as classes pela prop recebida:

```jsx
const variants = {
  primary: 'bg-cobalto text-white',
  danger:  'bg-tomate text-white',
}

<button className={clsx('rounded-xl border-2 border-tinta shadow-duro', variants[variant])} />
```

Usar nomes de classe completos, em vez de montar `bg-${cor}-500`, garante que o Tailwind encontre as classes ao ler o código. Classes montadas por template literal não aparecem inteiras no código-fonte e acabam ficando fora do CSS final.

| Componente | Props principais |
|---|---|
| `Button` | `variant` (`primary`, `secondary`, `success`, `danger`, `outline`), `size` (`sm`, `md`, `lg`), `fullWidth`, `disabled` |
| `Badge` | `variant` (`default`, `primary`, `success`, `warning`, `danger`), `rounded` |
| `Input` | `label`, `helperText`, `error`, `size` e qualquer prop nativa de `<input>` |
| `Card` | `title`, `subtitle`, `image` (URL) ou `media` (qualquer elemento, como o disco), `footer`, `variant` (`default`, `elevated`, `highlight`) |
| `Alert` | `variant` (`success`, `error`, `warning`), `title`, `onClose` |

Exemplo:

```jsx
import { Button, Badge, Input, Card, Alert } from './components'

<Button variant="primary">Salvar</Button>
<Button variant="danger" size="sm">Excluir</Button>
<Badge variant="success">Ativo</Badge>
<Input label="E-mail" error="E-mail inválido" />
<Card title="Produto" footer={<Button>Comprar</Button>}>Descrição</Card>
```

## Parte 3 – Desafio: componente Alert

```jsx
<Alert variant="success">Pedido confirmado. O disco sai amanhã.</Alert>
<Alert variant="error">Não conseguimos processar o pagamento.</Alert>
<Alert variant="warning">Esse disco tem um risco leve no lado B.</Alert>
```

A cor de fundo e do texto, o ícone e o título padrão mudam conforme a prop `variant`. Com a prop `onClose`, o alerta ganha um botão de fechar.

## Parte 4 – Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

### Vantagens

- **Estilo junto do componente.** O JSX e o visual ficam no mesmo arquivo. Para entender ou mudar um componente não é preciso abrir um `.css` separado.
- **Sem conflito de nomes.** Não há classes globais como `.card` ou `.button` que um arquivo pode sobrescrever em outro sem querer. Cada componente carrega as próprias classes utilitárias.
- **Variações por props ficam simples.** Um objeto `{ primary: '...', danger: '...' }` e o `clsx` resolvem o estilo condicional. Não é preciso criar modificadores como `.btn--danger` nem manter CSS separado para cada caso.
- **Consistência visual.** Espaçamentos, cores e tamanhos saem de uma escala fixa (`p-4`, `text-sm`, `blue-600`), o que evita valores soltos espalhados pelo projeto.
- **CSS final pequeno.** O Tailwind gera só as classes usadas nos arquivos listados em `content`.
- **Desenvolvimento rápido.** Estados como `hover:`, `focus-visible:` e `disabled:` e breakpoints como `sm:` e `lg:` são escritos direto na marcação.
- **CSS morto não se acumula.** Quando um componente é apagado, o estilo dele vai junto, sem sobrar regra esquecida num arquivo.

### Desvantagens

- **JSX mais poluído.** Listas longas de classes deixam a marcação difícil de ler, principalmente em componentes com muitos estados.
- **Curva de aprendizado.** É preciso decorar os nomes das utilidades (`gap-2`, `ring-inset`, `tracking-tight`...) e a forma como o Tailwind organiza as coisas.
- **Classes dinâmicas exigem cuidado.** Montar `bg-${cor}-500` não funciona de forma confiável, porque o Tailwind lê o código como texto e não encontra a classe completa. É preciso escrever as classes inteiras ou usar uma `safelist`.
- **Repetição.** Sem extrair componentes, o mesmo conjunto de classes acaba copiado em vários lugares. Por isso a componentização é praticamente obrigatória com Tailwind.
- **Dependência de ferramenta.** O projeto depende de build, PostCSS e configuração. Atualizações de versão (por exemplo, da v3 para a v4) podem mudar a forma de configurar.
- **Alguns estilos complexos ficam melhores em CSS.** Animações elaboradas, seletores muito específicos ou estilos de conteúdo vindo de fora podem ser mais claros num arquivo CSS tradicional ou com `@apply`.

**Conclusão:** em projetos React componentizados, o Tailwind combina bem com a ideia de componente, porque estilo e comportamento ficam encapsulados juntos e as variações viram props. O custo é uma marcação mais carregada e a necessidade de organizar bem as variantes, que é justamente o que uma biblioteca de componentes como esta resolve.
