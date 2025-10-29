import { Head } from "../../../components/Head/intex"
import { Snacks } from "../../../components/Snacks"
import { SnackTitle } from "../../../components/SnackTitle"

import CocaLata from "../../../assets/cocalata.jpg"
import RedBull from "../../../assets/redbull.jpg"

export default function Bebidas() {
    const data = [
        {
            id: 1,
            snack: 'drink',
            name: 'Coca-Cola',
            description: 'Refrigerante clássico, sabor cola bem gelado. Perfeito para acompanhar qualquer pedido.',
            price: 4.9,
            image: CocaLata
        },
        {
            id: 2,
            snack: 'drink',
            name: 'Red Bull',
            description: 'Energético para dar aquele boost de energia e concentração. Ideal para dias longos.',
            price: 8.9,
            image: RedBull
        }
    ]

    return (
        <>
            <Head title="Bebidas" description="Sempre geladinhas" />
            <SnackTitle> Bebidas </SnackTitle>
            <Snacks snacks={data}></Snacks>
        </>
    )
}