# Projeto Atletas - Gerenciamento e Cálculos de Parâmetros

## Descrição Geral

Este projeto consiste em uma aplicação desenvolvida em TypeScript/JavaScript capaz de receber informações de um atleta, calcular parâmetros relevantes como categoria, IMC e média de notas, e exibir essas informações para o usuário de forma organizada.

O projeto foi inspirado em uma encomenda dos organizadores de uma competição anterior, que apreciaram a solução proposta e decidiram solicitar uma nova aplicação mais completa.

---

## Requisitos do Projeto

### Atributos da Classe `Atleta`

A classe `Atleta` deve conter os seguintes atributos:

- `nome`: Nome completo do atleta.
- `idade`: Idade do atleta em anos.
- `peso`: Peso do atleta em kg.
- `altura`: Altura do atleta em metros.
- `notas`: Array de notas atribuídas ao atleta.

### Métodos da Classe `Atleta`

A classe deve implementar os seguintes métodos:

- `calculaCategoria()`: Calcula a categoria do atleta com base na idade.
- `calculaIMC()`: Calcula o Índice de Massa Corporal (IMC) do atleta.
- `calculaMediaValida()`: Calcula a média válida das notas do atleta.
- `obtemNomeAtleta()`: Retorna o nome do atleta.
- `obtemIdadeAtleta()`: Retorna a idade do atleta.
- `obtemPesoAtleta()`: Retorna o peso do atleta.
- `obtemNotasAtleta()`: Retorna as notas do atleta.
- `obtemCategoria()`: Retorna a categoria do atleta.
- `obtemIMC()`: Retorna o IMC do atleta.
- `obtemMediaValida()`: Retorna a média válida do atleta.

---

## Regras de Cálculo

### Categoria do Atleta

- Infantil: 9 a 11 anos
- Juvenil: 12 a 13 anos
- Intermediário: 14 a 15 anos
- Adulto: 16 a 30 anos
- Sem categoria: demais idades

### IMC e Média Válida

#### IMC

##### Fórmula

IMC = peso / (altura * altura)

##### Classificação do IMC

| Faixa IMC       | Categoria           |
|-----------------|-------------------|
| < 18,5          | Abaixo do peso     |
| 18,5 – 24,9     | Peso normal        |
| 25,0 – 29,9     | Sobrepeso          |
| 30,0 – 34,9     | Obesidade Grau I   |
| 35,0 – 39,9     | Obesidade Grau II  |
| ≥ 40,0          | Obesidade Grau III |

#### Média Válida

##### Definição

Calculada a partir das notas do atleta

## Exemplo de Uso

### Declaração de um Atleta

```javascript
const atleta = new Atleta(
    "Cesar Abascal",
    30,
    80,
    1.70,
    [10, 9.34, 8.42, 10, 7.88]
);
```

### Exibindo as Informações

console.log("Nome:", atleta.obtemNomeAtleta());
console.log("Idade:", atleta.obtemIdadeAtleta());
console.log("Peso:", atleta.obtemPesoAtleta());
console.log("Altura:", atleta.altura);
console.log("Notas:", atleta.obtemNotasAtleta());
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemIMC());
console.log("Média válida:", atleta.obtemMediaValida());

### Exemplo de Saída

Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.25333333

## Observações

- Caso não existam notas, deve lançar um erro ou retornar um valor padrão indicando ausência de notas  
- É recomendável validar os dados de entrada, como impedir notas negativas ou valores fora do intervalo esperado  
- A classe `Atleta` centraliza todos os dados e métodos relacionados ao atleta, facilitando manutenção e futuras extensões  
- O código pode ser executado diretamente em um ambiente Node.js com suporte a TypeScript (usando `ts-node`) ou após compilação para JavaScript  
- A estrutura da classe `Atleta` permite fácil extensão para novas funcionalidades ou integração com interfaces web ou GUI  
- O projeto é facilmente extensível para permitir novos cálculos ou integração com interfaces gráficas ou web
