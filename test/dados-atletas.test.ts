import { Atleta } from "../src/dados-atletas.js"

describe('', () => {
  test("retorna 10 quando há apenas uma nota 10", () => {
    const atleta = new Atleta("nome", 18, 60, 1.65, [10])
    const actual = atleta.obtemMediaValida()
    expect(actual).toEqual(10)
  })

  test("obtemMediaValida", () => {
    const atleta = new Atleta("nome", 18, 60, 1.65, [])
    const actual = atleta.obtemMediaValida()
    expect(actual).toEqual(-1)
  })

  test("erro quando não há notas", () => {
    const atleta = new Atleta("nome", 18, 60, 1.65, [])
    expect(() => atleta.calculaMediaValida()).toThrow("Não há notas")
  })
  
  test("erro quando há notas negativas", () => {
    const atleta = new Atleta("nome", 18, 60, 1.65, [-1, 2])
    expect(() => atleta.calculaMediaValida()).toThrow("Não pode colocar notas negativas")
  })
})
