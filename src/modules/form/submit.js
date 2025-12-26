import dayjs from "dayjs"

import{ scheduleNew } from "../../services/schedule-new.js"
import{schedulesDay} from "../schedules/load.js"

const form= document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

//Date atual para o input

const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// carrega a data atual.
selectedDate.value = inputToday

//define a data minima de agendamento
selectedDate.min = inputToday


form.onsubmit = async (event) => {
  // Previne o comportamento padrão de carregar a página
  event.preventDefault()

  try{
//recuperando o nome do cliente
const name = clientName.value.trim()

if(!name){
  return alert ("informe o nome do cliente!")
}

//recupera o horário selecionado
const hourSelected = document.querySelector ( ".hour-selected")
//recupera o horário selecionado

if(!hourSelected){
  return alert("selecione a hora.")
}
const [hour] = hourSelected.innerText.split(":")

//insere a hora na data
const when = dayjs(selectedDate.value).add(hour, "hour")


// Gera um ID
const id = new Date().getTime()

//faz os agendamentos
await scheduleNew({
  id,
  name,
  when,
})

//carrega os agendamentos que acabou de fazer
  await  schedulesDay()
  
  //limpa o input de nome do cliente
  clientName.value = ""

  }catch (error) {
    alert("Não foi possível realizar o agendamento.")
  console.log(error)
  }
}