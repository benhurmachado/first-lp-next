import { UserIcon } from "lucide-react"
import { ReviewType } from "../types/utilsTypes"

export const arrReviews: ReviewType[] = [
{
    name: "Carolina Azevedo",
    description: "Tutora da Mel e do Max",
    review: "Muito bom, meus gatos nunca ficaram tão tranquilos durante o banho. Atendimento excelente!",
    picture: <UserIcon className="h-24 w-24"/>
},
{
    name: "Ricardo Fernandes",
    description: "Tutor do Thor",
    review: "Profissionais super atenciosos. Meu cachorro sempre volta cheiroso e feliz, recomendo muito!",
    picture: <UserIcon className="h-24 w-24"/>
},
{
    name: "Ana Paula Ribeiro",
    description: "Tutora da Lili",
    review: "Gostei do cuidado com os detalhes, desde o atendimento até a finalização com laço e perfume.",
    picture: <UserIcon className="h-24 w-24"/>
},
{
    name: "Marcelo Oliveira",
    description: "Tutor da Nina e do Bob",
    review: "Deixei meus dois pets na hospedagem e fiquei tranquilo. Ambiente seguro e equipe maravilhosa.",
    picture: <UserIcon className="h-24 w-24"/>
},
{
    name: "Fernanda Souza",
    description: "Tutora do Simba",
    review: "Ótimo serviço de vacinação, foi rápido e sem estresse para o meu gato. Voltarei sempre!",
    picture: <UserIcon className="h-24 w-24"/>
}

]