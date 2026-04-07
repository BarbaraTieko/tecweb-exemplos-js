def soma(a, b):
    return a+b

def multiplicacao(a, b, c):
    return a*b*c

def multiplicacao2(a, b, c, d, e):
    return a*b*c*d*e


exercicios = {
    "soma": {
      "titulo": 'Soma valores',
      "descricao": 'Qual é o resultado de a + b?',
      "entrada": {"a": 1, "b":2},
      "pontuacao": 0.5
    },
    "multiplicacao": {
      "titulo": '...',
      "descricao": 'Qual é o resultado de a * b * c?',
      "entrada": {"a": 3, "b":5, "c":7},
      "pontuacao": 0.5
    },
    "multiplicacao2": {
      "titulo": '...',
      "descricao": 'Qual é o resultado de a * b * c?',
      "entrada": {"a": 3, "b":5, "c":7, 'd':2, 'e':5},
      "pontuacao": 0.5
    },
}

solucao = {
    "soma": soma,
    "multiplicacao":multiplicacao,
    "multiplicacao2":multiplicacao2,
}


for nome_ex in exercicios:

    funcao = solucao[nome_ex]

    obtido = funcao(*list(exercicios[nome_ex]["entrada"].values()))
    print(f'{nome_ex} - resposta: {obtido}')