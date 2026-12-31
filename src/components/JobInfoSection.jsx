import snarkdown from 'snarkdown'

export function JobInfoSection({ title, content, style}){
    const html = snarkdown(content)
    return(
        <section className={style}>
            <h2>{title}</h2>
            <div
                dangerouslySetInnerHTML={{
                    __html: html
                }}
            />
        </section>
    )
}