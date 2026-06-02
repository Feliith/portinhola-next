import { ShoppingBag, Search, Menu, Mars, Venus, Baby, Backpack, Award, ZodiacLeo, Gift, Ellipse, Phone, UserRound } from "lucide-react"
import logo from "../assets/logo_02.png"

export default function Navbar() {

    const links = [
        {href:"", label:"MASCULINO", icon: Mars},
        {href:"", label:"FEMININO", icon: Venus},
        {href:"", label:"INFANTIL", icon: Baby},
        {href:"", label:"ACESSÓRIOS", icon: Backpack},
        {href:"", label:"MARCAS", icon: Award},
        {href:"", label:"UNIFORMES ANGLO", icon: ZodiacLeo},
        {href:"", label:"OLYMPIKUS CORRE", icon: Ellipse},
        {href:"", label:"GIFT CARDS", icon: Gift}
    ]


    return (
        <header 
        className="
        fixed top-0 z-50
        w-full 
        bg-black/50"
        >
            <div className="flex items-end justify-between px-30 w-full h-[24px] bg-black/50 text-[11px] font-semibold align-bottom">
                <span className=" flex items-center gap-2">
                    <Phone size={14} className="text-lime-400" />
                    TELEFONE
                    <a className="hover:text-lime-400 ease-in-out duration-200 cursor-pointer">(35) 3025-8402</a>
                    -
                    <a className="hover:text-lime-400 ease-in-out duration-200 cursor-pointer">(35) 99272-4653</a>
                </span>
                <span className="flex items-center gap-14">
                    <a className="hover:text-lime-400 ease-in-out duration-200 cursor-pointer">RASTREAR ENCOMENDAS</a>
                    <a className="hover:text-lime-400 ease-in-out duration-200 cursor-pointer">PEDIDOS</a>
                    <a className="hover:text-lime-400 ease-in-out duration-200 cursor-pointer flex gap-2">
                        <UserRound size={16} className="text-lime-400" />
                        MINHA CONTA
                    </a>
                </span>
            </div>
            <div 
            className="
            flex items-center justify-between
            px-30
            w-full h-24
            mx-auto
            border-b-2 border-lime-400/50
            "
            >

                <button 
                href=""
                className="w-[220px] cursor-pointer">
                    <img
                        src={logo}
                        alt="Portinhola"
                        className="h-16 object-contain"
                    />
                </button>

                <div 
                className="
                hidden md:flex items-center 
                px-3 py-1 
                w-full max-w-[600px]
                bg-[#0f0f0f] 
                border border-zinc-400/30 
                rounded-lg
                "
                >
                    <input
                        type="text"
                        placeholder="O que procura hoje?"
                        className="
                        w-full 
                        bg-transparent  
                        text-sm text-white placeholder:text-zinc-500
                        outline-none
                        "
                    />

                    <Search className="text-lime-400 scale-95 cursor-pointer" />
                </div>

                <div className="relative w-[220px] flex justify-end">
                    <button 
                    className="
                    w-8 h-8 
                    hover:scale-105 hover:brightness-50
                    duration-200 ease-in-out
                    cursor-pointer 
                    "
                    >
                        <ShoppingBag className="text-lime-400" />

                        <span 
                        className="
                        absolute -top-2 -right-2 
                        flex items-center justify-center
                        w-5 h-5
                        bg-lime-400 
                        text-black text-xs font-bold
                        rounded-full
                        "
                        >
                            0
                        </span>
                    </button>
                </div>
            </div>
            <div 
            className="
            flex items-center justify-between
            px-50 
            w-full h-12 
            bg-black/50  
            border-b-2 border-zinc-400/30
            ">
                    {links.map((link) => {

                    const Icon = link.icon

                    return (
                        <a
                        key={link.label}
                        href={link.href}
                        className="
                        flex gap-2 items-center
                        text-center text-xs font-bold 
                        hover:text-lime-400 transition
                        "
                        >

                        {Icon && (
                            <Icon size={18} className="text-zinc-500" />
                        )}

                        {link.label}

                        </a>
                    )
                    })}
            </div>
        </header>
    )
}