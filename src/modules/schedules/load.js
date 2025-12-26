import{ scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js"
import{ hoursLoad } from "../form/hours-load.js"
import{scheduleShow} from "../schedules/show.js"

//seleciona o input de date.
const selectedDate = document.getElementById("date")

export async function schedulesDay() {
//obtém a data do input
const date = selectedDate.value

//buscar na API os agendamentos
const dailySchedules = await scheduleFetchByDay({ date })

//Exibe os agendamentos
scheduleShow({ dailySchedules})

  //Renderiza as horas disponíveis.
  hoursLoad({ date, dailySchedules })
}
