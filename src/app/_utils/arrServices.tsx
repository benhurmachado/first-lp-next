import { Home, Scissors, Stethoscope, Syringe, Truck } from "lucide-react";
import { ServicesType } from "../types/utilsTypes";

export const arrServices: ServicesType[] = [
{
    title: "Banho e Tosa",
    description: "Cuidados completos para o seu pet: banho relaxante, tosa higiênica e estética, finalização com perfume suave e carinho especial.",
    duration: "1h",
    price: "R$ 50,00",
    icon: <Scissors />,
    linkText: "Olá, vi no site sobre Banho e Tosa e gostaria de mais informações."
},
{
    title: "Consulta Veterinária",
    description: "Atendimento completo para avaliar a saúde do seu pet, com orientações personalizadas e prevenção de doenças.",
    duration: "30min",
    price: "R$ 120,00",
    icon: <Stethoscope />,
    linkText: "Olá, vi no site sobre Consulta Veterinária e gostaria de mais informações."
},
{
    title: "Vacinação",
    description: "Proteção essencial para cães e gatos com vacinas atualizadas, garantindo mais segurança e qualidade de vida.",
    duration: "20min",
    price: "R$ 90,00",
    icon: <Syringe />,
    linkText: "Olá, vi no site sobre Vacinação e gostaria de mais informações."
},
{
    title: "Hospedagem Pet",
    description: "Ambiente acolhedor, seguro e monitorado para o seu pet se sentir em casa durante sua ausência.",
    duration: "Diária",
    price: "R$ 80,00",
    icon: <Home />,
    linkText: "Olá, vi no site sobre Hospedagem Pet e gostaria de mais informações."
},
{
    title: "Pet Shop Delivery",
    description: "Comodidade para você: produtos, rações e acessórios entregues diretamente na sua casa com rapidez e cuidado.",
    duration: "Sob consulta",
    price: "A partir de R$ 20,00",
    icon: <Truck />,
    linkText: "Olá, vi no site sobre Pet Shop Delivery e gostaria de mais informações."
}
]