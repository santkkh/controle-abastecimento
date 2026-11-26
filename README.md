# ⛽ Controle de Abastecimento

Sistema simples para registrar as vendas de um posto de combustível e ver o resumo do dia.

🔗 **[Abrir o site](https://santkkh.github.io/controle-abastecimento/)**

O projeto tem duas versões independentes que seguem a mesma lógica:

- **Web** (HTML, CSS e JavaScript), com visor de bomba que calcula o total enquanto você digita.
- **Terminal** (Java).

## Funcionalidades

- Registro de abastecimentos de Álcool, Gasolina ou Diesel
- Validação de litros e preço (somente valores maiores que zero)
- Faturamento, litros vendidos e média por venda
- Maior venda do dia e combustível mais usado (com tratamento de empate)
- Remoção de um registro (versão web)

## Como rodar

### Versão web

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

### Versão Java

É preciso ter o JDK instalado.

```bash
cd java
javac -encoding UTF-8 ControleAbastecimento.java
java ControleAbastecimento
```

> Em computadores configurados em português, o Java espera **vírgula** nas casas decimais (`6,19`). Em inglês, ponto (`6.19`).

## Estrutura

```
controle-abastecimento/
├── index.html
├── style.css
├── script.js
├── java/
│   └── ControleAbastecimento.java
└── README.md
```

## Conceitos praticados

- **Java:** `Scanner`, `if / else if / else`, `while` com flag de parada, `do-while`, contadores e acumuladores
- **JavaScript:** manipulação do DOM, eventos, listas (arrays), laço `for` e funções
- **HTML e CSS:** formulários, tabelas, CSS Grid e layout responsivo

## Próximas melhorias

- [ ] Salvar os registros com `localStorage`
- [ ] Tratar letras digitadas no lugar de números na versão Java
- [ ] Ligar a página web a uma API em Java

## Autor

**Gabriel Araújo**, estudante de Sistemas de Informação na Unitins (Palmas/TO).
