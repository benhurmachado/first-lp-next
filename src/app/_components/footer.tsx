import Image from "next/image"
import { arrBrands } from "../_utils/arrBrands"
import { FacebookLogoIcon, InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr"

const brands = arrBrands


export function Footer(){
    return(
        <section className="bg-[#E84c3d] py-16 text-white">
            <div className="container mx-auto px-4">
                <div className="border-b border-white/20 pb-8">
                    <h4 className="text-3xl font-semibold mb-8 text-center">Marcas que trabalhamos</h4>

                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
                        {brands.map((item, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg flex items-center justify-center">
                                <Image 
                                src={item.logo}
                                alt={item.name}
                                width={100}
                                height={50}
                                quality={100}
                                style={{
                                    width: "auto",
                                    height: "auto"
                                }}
                                className="object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5">
                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Pet Shop</h3>
                        <p className="mb-4">Cuidando do seu melhor amigo com amor e dedicação</p>
                        <a 
                        href={`https://wa.me/999999999999?text=Olá vim pelo site e gostaria de mais informações`}
                        target='_blank'
                        className="bg-green-500 px-4 py-2 rounded-md mt-4"
                        >
                            Contato via Whatsapp

                        </a>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Contatos</h3>
                        <p>Email: email@email.com</p>
                        <p>Telefone: (54) 999999999</p>
                        <p>Endereco: Rua Bairro Cidade Estado</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold mb-2">Redes Sociais</h3>
                        <div className="flex gap-4">
                            <a 
                            href=""
                            target="_blank"
                            className="bg-blue-500 px-4 py-2 rounded-md mt-4"
                            >
                             <FacebookLogoIcon className="w-8 h-8"/>   
                            </a>
                            <a 
                            href=""
                            target="_blank"
                            className="bg-pink-500 px-4 py-2 rounded-md mt-4"
                            >
                             <InstagramLogoIcon className="w-8 h-8"/>   
                            </a>
                        </div>
                    </div>

                </footer>

            </div>
        </section>
    )
}