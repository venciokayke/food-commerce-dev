import { Head } from "../../../components/Head/intex"
import { Snacks } from "../../../components/Snacks"
import { SnackTitle } from "../../../components/SnackTitle"

import PizzaMarg from "../../../assets/pizzaMarguerita.jpg"
import PizzaCalab from "../../../assets/pizzaCalabresa.jpg"

export default function Pizzas() {
    const data = [
        {
            id: 1,
            snack: 'pizza',
            name: 'Margherita',
            description: 'Clássica Pizza Margherita: molho de tomate caseiro, mussarela cremosa, folhas de manjericão fresco e um fio de azeite extravirgem sobre massa fina e crocante. Simples, equilibrada e deliciosa.',
            price: 69.90,
            image: PizzaMarg
        },
        {
            id: 2,
            snack: 'pizza',
            name: 'Calabresa',
            description: 'Clássica Pizza Calabresa: molho de tomate caseiro, mussarela derretida, generosas rodelas de calabresa defumada, cebola fatiada, azeitonas e orégano, finalizada com um fio de azeite extravirgem sobre massa fina e crocante. Sabor marcante e irresistível.',
            price: 74.90,
            image: PizzaCalab
        }
    ]

    return (
        <>
            <Head title="Pizzas" description="Nossas melhores pizzas" />
            <SnackTitle> Pizzas </SnackTitle>
            <Snacks snacks={data}></Snacks>
        </>
    )
}