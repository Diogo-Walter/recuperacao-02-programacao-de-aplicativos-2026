let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

let alterarId = null;

const inputEmpresa = document.getElementById("empresa");
const inputCidade = document.getElementById("cidade");
const selectArea = document.getElementById("area");
const inputTurma = document.getElementById("turma");
const inputProfessor = document.getElementById("responsavel");
const inputData = document.getElementById("data");
const inputHorario = document.getElementById("horario");
const inputVagas = document.getElementById("vagas");
const inputCampoInteiro = document.getElementById("observacoes");

const botaoSalvar = document.getElementById("botao-salvar");
const mensagemn = document.getElementById("mensagem");
const agendarVisitas = document.getElementById("titulo-lista");
const listaVisitas = document.getElementById("lista-visitas");

function cadastrar() {
    const empresa = inputEmpresa.value;
    const cidade = inputCidade.value;
    const area = selectArea.value;
    const turma = inputTurma.value;
    const responsavel = inputProfessor.value;
    const data = inputData.value;
    const horario = Number(inputHorario.value);
    const vagas = Number(inputVagas.value);
    const observacoes = inputCampoInteiro.value;


    if(!empresa || !cidade || !area || !turma || !professor || !data || !horario || !vagas){
    return { erro: "Preencha todos os campos obrigatórios."};
    }

    if(!Number.isInteger(vagas) || vagas <= 0) {
    return { erro: "O numero de vagas deve ser inteiro maior que zero."};
    }

    return {
    dados: { empresa, cidade, area, turma, responsavel, data, horario, vagas, observacoes},
    };
}

function resetarInterface() {
    inputEmpresa.value = "";
    inputCidade.value = "";
    selectArea.value = "";
    inputTurma.value = "";
    inputProfessor.value = "";
    inputData.value = "";
    inputHorario.value = "";
    inputVagas.value = "";
    inputCampoInteiro.value = "";

    alterarId = null;
    botaoSalvar.textContent = "botao-salvar";
}

function salvarVisitas() {
  const resultado = cadastrar();

 
  if (resultado.erro) {
    mensagemn.textContent = resultado.erro;
    return;
  }

  mensagemn.textContent = "";

  if (alterarId === null) {
    const maiorId = visitas.reduce((max, item) => Math.max(max, item.id), 0);

    const novaVisita = {
      id: maiorId + 1,
      ...resultado.dados,
    };

    visitas.push(novaVisita);
    mensagemn.textContent = "Visita cadastrada com sucesso!";
  } else 

  resetarInterface();
  renderizarVisitas();
}

function excluirVisita(id) {
  const confirmou = confirm("Deseja realmente excluir esta visita?");
  if (!confirmou) return;
  
  visitas = visitas.filter((item) => item.id !== id);

  if (alterarId === id) {
    resetarInterface();
  }

  renderizarVisitas();
}

botaoSalvar.addEventListener("click", salvarVisitas);


renderizarVisitas();