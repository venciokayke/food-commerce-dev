interface HeadProps {
    title: string
    description?: string
}

export function Head({ title, description = '' }: HeadProps) {
    document.title = `Food Commerce | ${title}`
    document.querySelector('[name=description]')?.setAttribute('content', description) //O interrogação significa que, caso "document.querySelector('[name=description]')" seja nulo, ele não execute o que estiver dali para frente.

    return null
}