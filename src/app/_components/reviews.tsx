"use client"

import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Clock} from 'lucide-react'
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr'
import { arrReviews } from '../_utils/arrReviews'

const reviews = arrReviews;

export function Reviews(){

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true
    })

    function scrollPrev(){
        emblaApi?.scrollPrev();
    }

    function scrollNext(){
        emblaApi?.scrollNext();
    }

    return (
        <section className="bg-[#FFD449] py-16">
            <div className="container mx-auto px-4">
                <div className="mb-12">
                    <h2 className="font-4xl text-center font-bold">Avaliações dos nossos clientes</h2>
                </div>

                <div className="relative max-4xl mx-auto">

                <div className='overflow-hidden' ref={emblaRef}>
                    <div className='flex'>
                    {reviews.map((item, index) => (
                        <div key={index} className='flex-[0_0_100%] min-w-0 px-3'>
                            <article className='bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col'>
                            
                            <div className='flex flex-col items-center text-center space-y-4'>
                                <div className=''>
                                    {item.picture}
                                </div>
                                <p className='text-gray-200'>{item.review}</p>
                                <div>
                                    <p className='font-bold'>{item.name}</p>
                                    <p className='text-sm text-gray-400'>{item.description}</p>
                                </div>
                            </div>

                            </article>
                        </div>
                    ))} 
                    </div>
                </div>
                <button className='absolute left-3 -translate-y-1/2 -translate-x-1/2 top-1/2 
                bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 z-10' onClick={scrollPrev}>
                    <ChevronLeft 
                    className='w-6 h-6 text-gray-600'
                    />
                </button>

                <button className='absolute -right-6 -translate-y-1/2 -translate-x-1/2 top-1/2 
                bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 z-10' onClick={scrollNext}>
                    <ChevronRight 
                    className='w-6 h-6 text-gray-600'
                    />
                </button>

                </div>
            </div>
        </section>
    )
}