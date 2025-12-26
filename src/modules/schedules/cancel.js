import{ schedulesDay } from "./load.js"
import {scheduleCancel } from "../../services/schedule-cancel.js" 
const periods = document.querySelectorAll(".period")


//gera evento de click para cada lista (manha, Tarde e noite)
periods.forEach((period) => {
  //captura o evento de clipe na lista.
  period.addEventListener("click", async (event) => {
    if(event.target.classList.contains("cancel-icon")){
      // obtém a li pai do elemento clicado.
      const item = event.target.closest("li")

      //pega o id do agendamento para remover
      const { id } = item.dataset

      //confirma que o id foi selecionado
      if(id){
        //confirma se o usuario quer cancelar
        const isConfirm = confirm(
          "tem certeza que deseja cancelar o agendamento?"
        )
        if(isConfirm) {
          //faz a requisição na API para cancelar
          await scheduleCancel ({ id })
          schedulesDay()
        }

      }
    }
  })
})