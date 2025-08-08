"use client"
import { useState } from 'react'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { LogIn } from 'lucide-react'

const LoginForm = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    }
    return (
        <Card className='w-full max-w-md p-6 shadow-lg rounded-2xl'>
            {/* <h2 className='text-lg font-semibold'>Login</h2> */}
            <div className="flex flex-col gap-4 items-center justify-center">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 p-4 flex items-center justify-center">
                    <LogIn className='w-8 h-8 text-black' />
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                    <h1 className='text-2xl font-medium'>Sign in with email</h1>
                    <p className='text-gray-400 text-center'>Access your account by entering your email and password below.</p>
                </div>
            </div>
            <form className='mt-4' onSubmit={handleSubmit}>
                <div className='mb-4'>
                    <Input
                        type='email'
                        id='email'
                        onChange={handleChange}
                        className='mt-1 block w-full border border-gray-300 rounded-lg p-2 focus-visible:ring-0 focus:outline-none'
                        placeholder='Email'
                        required
                    />
                </div>
                <div className='mb-4'>
                    <Input
                        type='password'
                        id='password'
                        onChange={handleChange}
                        className='mt-1 block w-full border border-gray-300  p-2 focus-visible:ring-0 focus:outline-none rounded-lg'
                        placeholder='Password'
                        required
                    />
                </div>
                <Button
                    type='submit'
                    variant="secondary"
                    className='w-full focus:ring-0 focus:outline-none bg-black text-white hover:bg-gray-800 transition-colors duration-300 rounded-lg'
                >
                    Login
                </Button>
            </form>
        </Card>
    )
}

export default LoginForm