import { Button, Input } from '@headlessui/react'


function InputUrl(){
    return (
        <section className='bg-stone-50'>
            <div className="container m-auto pt-20 pb-20">
                <Input name="full_name" type="text" className="rounded m-auto flex w-lg border p-4 border-black text-black" placeholder="Website url" />
                <Button name="analyze_page_btn" className="rounded cursor-pointer bg-blue-700 px-4 py-2 text-1xl text-white data-hover:bg-blue-800">
                    Analyze Page
                </Button>
            </div>
        </section>
    )
};

export { InputUrl }
