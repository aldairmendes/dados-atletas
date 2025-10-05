enum Categoria {
  Infantil = 'Infantil',
  Juvenil = 'Juvenil',
  Intermediario = 'Intermediário',
  Adulto = 'Adulto',
  SemCategoria = 'Sem categoria'
}

enum IMC {
  AbaixoDoPeso = 'Abaixo do peso',
  PesoNormal = 'Peso normal',
  Sobrepeso = 'Sobrepeso',
  ObesidadeGrauI = 'Obesidade Grau I',
  ObesidadeGrauII = 'Obesidade Grau II',
  ObesidadeGrauIII = 'Obesidade Grau III'
}

class Atleta{
    nome: string
    idade: number
    peso: number
    altura: number
    notas: number[]
    categoria: Categoria
    imc: IMC

    constructor(nome:string, idade:number, peso:number, altura:number, notas:number[]){
        this.nome = nome
        this.idade = idade
        this.peso = peso
        this.altura = altura
        this.notas = notas

        this.categoria = this.calculaCategoria(this.idade)
        this.imc = this.calculaIMC(this.peso, this.altura)
    }
    calculaCategoria(idade:number):Categoria{
        
        // Infantil: 9 a 11 anos
        // Juvenil: 12 e 13 anos
        // Intermediário: 14 e 15 anos
        // Adulto: 16 a 30 anos
        // Sem categoria: demais idades

        if(idade > 9 && idade <= 11) return Categoria.Infantil
        if(idade > 11 && idade <= 13) return Categoria.Juvenil
        if(idade > 13 && idade <= 15) return Categoria.Intermediario
        if(idade > 15 && idade <= 30) return Categoria.Adulto
        return Categoria.SemCategoria
        
    }

    calculaIMC(peso:number, altura:number):IMC{

        // Abaixo do peso (IMC < 18,5), 
        // Peso normal (18,5 – 24,9), 
        // Sobrepeso (25,0 – 29,9), 
        // Obesidade Grau I (30,0 – 34,9), 
        // Obesidade Grau II (35,0 – 39,9), 
        // Obesidade Grau III (IMC ≥ 40,0)

        const imc = peso / (Math.pow(altura, 2))

        if(imc <= 18.5) return IMC.AbaixoDoPeso
        if(imc > 18.5 && imc <= 24.9) return IMC.PesoNormal
        if(imc > 24.9 && imc <= 29.9) return IMC.Sobrepeso
        if(imc > 29.9 && imc <= 34.9) return IMC.ObesidadeGrauI
        if(imc > 34.9 && imc <= 39.9) return IMC.ObesidadeGrauII
        return IMC.ObesidadeGrauIII
    }

    calculaMediaValida():number{
        if (this.notas.some(nota => nota < 0)) {
            throw new Error("Não pode colocar notas negativas")
        }

        if(this.notas.length != 0){
            return this.notas.reduce((acc, nota) => acc + nota, 0)
                / this.notas.length
        }else{
            throw new Error("Não há notas")
        }
    }

    obtemNomeAtleta(){
        return this.nome
    }

    obtemIdadeAtleta(){
        return this.idade
    }

    obtemPesoAtleta(){
        return this.peso
    }

    obtemNotasAtleta(){
        return this.notas
    }

    obtemCategoria(){
        return this.categoria
    }

    obtemIMC(){
        return this.imc
    }

    obtemMediaValida(): number {
        try {
            return this.calculaMediaValida()
        } catch (exception: any) {
            console.error(`Erro: ${exception.message ?? exception}`)
            return -1
        }
    }
}

// Área de testes //

function testarAtleta() {
  console.log("=== Testes da classe Atleta ===")

  const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88])
  console.log("Nome:", atleta.obtemNomeAtleta())
  console.log("Idade:", atleta.obtemIdadeAtleta())
  console.log("Peso:", atleta.obtemPesoAtleta())
  console.log("Notas:", atleta.obtemNotasAtleta())
  console.log("Categoria:", atleta.obtemCategoria())
  console.log("IMC:", atleta.obtemIMC())
  console.log("Média válida:", atleta.obtemMediaValida())

  console.log("\n=== Teste de categorias ===")
  console.log("Idade 10 →", new Atleta("João", 10, 40, 1.4, [8]).obtemCategoria())
  console.log("Idade 13 →", new Atleta("Ana", 13, 45, 1.5, [8]).obtemCategoria())
  console.log("Idade 15 →", new Atleta("Pedro", 15, 50, 1.6, [8]).obtemCategoria())
  console.log("Idade 25 →", new Atleta("Carlos", 25, 70, 1.75, [8]).obtemCategoria())
  console.log("Idade 5 →", new Atleta("César", 5, 20, 1.0, [8]).obtemCategoria())

  console.log("\n=== Teste de IMC ===")
  console.log("Abaixo do peso:", new Atleta("Leve", 20, 45, 1.75, [8]).obtemIMC())
  console.log("Peso normal:", new Atleta("Normal", 25, 65, 1.7, [8]).obtemIMC())
  console.log("Sobrepeso:", new Atleta("Sobre", 25, 80, 1.7, [8]).obtemIMC())
  console.log("Obesidade I:", new Atleta("G1", 25, 95, 1.7, [8]).obtemIMC())
  console.log("Obesidade II:", new Atleta("G2", 25, 105, 1.7, [8]).obtemIMC())
  console.log("Obesidade III:", new Atleta("G3", 25, 120, 1.7, [8]).obtemIMC())

  console.log("\n=== Teste de erro ===")
  const atletaErro = new Atleta("SemNotas", 20, 70, 1.7, [])
  try {
    console.log(atletaErro.calculaMediaValida())
  } catch (e: any) {
    console.error("Erro capturado (esperado):", e.message)
  }

  console.log("obtemMediaValida() com erro retorna:", atletaErro.obtemMediaValida())

  console.log("\n=== Testes concluídos ===")
}

testarAtleta()

// ======================================================



export { Atleta, Categoria, IMC };