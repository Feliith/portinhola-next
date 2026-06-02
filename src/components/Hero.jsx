import { easeOut, motion } from "framer-motion"
import { ArrowBigRight, MoveRight, ShoppingBag } from "lucide-react"

import bgHeroCorre5 from "../assets/bg-corre-5.png"

import bgLink01 from "../assets/bg-link-01.png"
import bgLink02 from "../assets/bg-link-02.png"
import bgLink03 from "../assets/bg-link-03.png"
import bgLink04 from "../assets/bg-link-04.png"
import bgLink05 from "../assets/bg-link-05.png"

export default function Hero() {

    const links = [
        {href:"", label:"RUNNING", description:"VELOCIDADE E LEVEZA", img:bgLink01},
        {href:"", label:"ACADEMIA", description:"FORÇA E DESEMPENHO", img:bgLink02},
        {href:"", label:"CASUAL", description:"O ESTILO PARA O SEU DIA", img:bgLink03},
        {href:"", label:"FUTEBOL", description:"CONTROLE TOTAL", img:bgLink04},
        {href:"", label:"INFANTIL", description:"DIVERSÃO E CONFORTO", img:bgLink05},
    ]
    
    return (
        <section className="pt-[230px] pl-24 w-full relative min-h-[103vh] flex overflow-hidden">

            <div className="absolute inset-0">
                <img
                    src={bgHeroCorre5}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="z-10">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: easeOut }}
                >

                    <h1
                    className="
                    flex flex-col 
                    text-6xl lg:text-7xl font-semibold font-['Barlow_Condensed'] italic 
                    tracking-tighter !leading-[0.75]
                    "
                    >
                        TODA
                        <span className="text-lime-400"> PERFORMANCE </span>
                        COMEÇA NOS PÉS.
                    </h1>

                    <p 
                    className="
                    mt-5 mb-3 max-w-xl
                    text-zinc-300 text-sm
                    "
                    >
                        AS MELHORES MARCAS, OS MELHORES RESULTADOS.
                    </p>

                    <div className="flex">
                        <button 
                        className="
                        flex items-center justify-center
                        px-8 py-2 mr-8 gap-1
                        bg-lime-400 
                        text-black text-sm font-bold
                        rounded-md  
                        hover:scale-[1.03] hover:brightness-60
                        transition-all duration-300 cursor-pointer">
                            VER LANÇAMENTOS {<ArrowBigRight size={18} />}
                        </button>

                        <button 
                        className="
                        px-8 py-2
                        text-sm 
                        bg-black/50
                        border-2 border-white/40 
                        rounded-md hover:border-lime-400 transition-all duration-300 cursor-pointer">
                            COMPRAR AGORA
                        </button>
                    </div>
                    
                </motion.div>
            </div>

        
            <div 
            className="
                absolute left-0 right-0 bottom-[80px]
                flex items-center justify-center gap-1
                px-20
                w-full h-[160px]
                overflow-hidden
            "
            >
                {links.map((link) => (
                    <button
                    key={link.label}
                    href={link.href}
                    className="
                    relative flex flex-col 
                    overflow-hidden w-full h-full 
                    rounded-tl-lg rounded-tr-lg 
                    border-2 border-zinc-400/30 border-b-0
                    opacity-90
                    hover:translate-y-[5px]
                    hover:brightness-50
                    ease-in-out duration-100 
                    cursor-pointer
                    z-10
                    "
                    >
                        <div className="absolute top-4 left-4 flex flex-col text-start w-full h-full p-2">
                            <span className="z-10 font-['Barlow_Condensed'] italic text-3xl font-semibold tracking-tighter !leading-[0.75] mb-7">
                                {link.label}
                            </span>
                            <span className="max-w-[40%] text-xs z-10 text-zinc-300 text-sm">
                                {link.description}
                                <MoveRight className="strokeWidth={1} text-lime-400" />
                            </span>
                        </div>
                        <img
                            src={link.img}
                            className="w-full h-full object-cover scale-130 z-5"
                        />
                    </button>
                ))}
            </div>

            <div 
            className="
            flex items-center justify-center gap-20
            absolute left-0 bottom-0 
            w-full h-[80px] 
            text-sm
            bg-black/60 
            border-b-2 border-b-lime-400/50 border-t-2 border-t-zinc-400/20
            "
            >
                <div className="flex items-center gap-3">
                    <ShoppingBag className="text-lime-400" />
                    <div className="flex flex-col">
                        <span>ENVIO PARA TODO O BRASIL</span>
                        <span className="text-zinc-400">com comodidade e segurança.</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <ShoppingBag className="text-lime-400" />
                    <div className="flex flex-col">
                        <span>PARCELE SUAS COMPRAS</span>
                        <span className="text-zinc-400">em até 6x sem juros.</span>
                    </div>
                </div><div className="flex items-center gap-3">
                    <ShoppingBag className="text-lime-400" />
                    <div className="flex flex-col">
                        <span>ACEITAMOS PAGAMENTO POR PIX</span>
                        <span className="text-zinc-400">Agilize suas compras.</span>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <ShoppingBag className="text-lime-400"/>
                    <div className="flex flex-col">
                        <span>AMBIENTE CONFIÁVEL</span>
                        <span className="text-zinc-400">Site protegido com alta tecnologia.</span>
                    </div>
                </div>
            </div>

        </section>
    )
}