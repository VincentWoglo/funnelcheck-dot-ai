import { dashboard, login, register } from '@/routes';
import { Header } from '@/components/global/header';
import { Footer } from '@/components/global/footer';
import { InputUrl } from '@/components/kw-components/homeUrlInput';

import { type SharedData } from '@/types';
import { Input } from '@headlessui/react'
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
        <Header />

        <Head title="Welcome">
            <link rel="preconnect" href="https://fonts.bunny.net" />
            <link
                href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                rel="stylesheet"
            />
        </Head>

        <InputUrl />
        <Footer />
        </>
    );
}
