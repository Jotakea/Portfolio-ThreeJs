import { abilities } from "../constants"

const FeatureCards = () => {
    return (
        <section className="w-full padding-x-lg" aria-labelledby="abilities-title">
            <h2 id="abilities-title" className="sr-only">What I Bring to the Table</h2>
            <div className="mx-auto grid-3-cols">
                {abilities.map(({ imgPath, title, desc }) => (
                    <div
                        key={title}
                        className="card-border rounded-xl p-8 flex flex-col gap-4"
                    >
                        <div className="size-14 flex items-center justify-center rounded-full">
                            <img
                                src={imgPath}
                                alt=""
                                width={50}
                                height={50}
                                loading="lazy"
                            />
                        </div>
                        <h3 className="text-white text-2xl font-semibold mt-2">{title}</h3>
                        <p className="text-white-50 text-lg">{desc}</p>
                    </div>
                ))}
            </div>
        </section>)
}

export default FeatureCards
