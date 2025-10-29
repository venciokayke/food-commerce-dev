import { Head } from "../../../components/Head/intex"
import { Snacks } from "../../../components/Snacks"
import { SnackTitle } from "../../../components/SnackTitle"

import CrepeNutella from "../../../assets/crepenutella.jpg"
import ShakeOreo from "../../../assets/shakeoreo.jpg"

export default function Sobremesas() {
    const data = [
        {
            id: 1,
            snack: 'sweets',
            name: 'Crepe de Nutella e Morango',
            description: 'Crepe fino e dourado recheado com Nutella cremosa e morangos frescos — doce, cremoso e levemente refrescante.',
            price: 19.90,
            image: CrepeNutella
        },
        {
            id: 2,
            snack: 'sweets',
            name: 'Shake de Oreo',
            description: 'Shake cremoso de sorvete de baunilha batido com pedaços de biscoito Oreo e calda de chocolate, finalizado com chantilly e biscoitos crocantes.',
            price: 29.90,
            image: ShakeOreo
        }
    ]

    return (
        <>
            <Head title="Sobremesas" description="Nossas melhores sobremesas" />
            <SnackTitle> Sobremesas </SnackTitle>
            <Snacks snacks={data}></Snacks>
        </>
    )
}