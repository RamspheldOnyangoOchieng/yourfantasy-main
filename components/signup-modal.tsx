"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/auth-context"
import { AlertCircle, X } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { useAuthModal } from "./auth-modal-context"
import Image from "next/image"

export function SignupModal() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const router = useRouter()
    const { signup } = useAuth()
    const { isSignupModalOpen, closeSignupModal, switchToLogin } = useAuthModal()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (password.length < 6) {
            setError("Password must be at least 6 characters")
            return
        }

        setIsLoading(true)

        try {
            const success = await signup(username, email, password)
            if (success) {
                window.location.reload()
            } else {
                setError("Email already in use")
            }
        } catch (err) {
            setError("An error occurred during signup")
            console.error(err)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={isSignupModalOpen} onOpenChange={closeSignupModal}>
            <DialogContent className="max-w-3xl p-0 bg-[#1E1E1E] border-[#252525] rounded-lg grid grid-cols-2">
                <div className="relative h-full w-full">
                    <Image
                        src="/signup-placeholder.jpeg"
                        alt="Signup image"
                        layout="fill"
                        objectFit="cover"
                        className="rounded-l-lg"
                    />
                </div>
                <div className="relative p-8">
                    <DialogTitle className="sr-only">Create Account</DialogTitle>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 z-10 bg-transparent hover:bg-black/20 text-white"
                        onClick={closeSignupModal}
                    >
                        <X className="h-4 w-4" />
                    </Button>

                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
                    </div>

                    {error && (
                        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg mb-6 flex items-center">
                            <AlertCircle className="h-5 w-5 mr-2" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label
                                htmlFor="username-signup"
                                className="block text-sm font-medium text-gray-300"
                            >
                                Username
                            </label>
                            <Input
                                id="username-signup"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="bg-[#252525] border-[#333333] text-white focus:ring-[[#FF5722]] focus:border-[[#FF5722]]"
                                placeholder="Username"
                            />
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="email-signup"
                                className="block text-sm font-medium text-gray-300"
                            >
                                E-mail
                            </label>
                            <Input
                                id="email-signup"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="bg-[#252525] border-[#333333] text-white focus:ring-[[#FF5722]] focus:border-[[#FF5722]]"
                                placeholder="E-mail"
                            />
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="password-signup"
                                className="block text-sm font-medium text-gray-300"
                            >
                                Password
                            </label>
                            <Input
                                id="password-signup"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="bg-[#252525] border-[#333333] text-white focus:ring-[[#FF5722]] focus:border-[[#FF5722]]"
                                placeholder="Password"
                            />
                            <p className="text-xs text-muted-foreground">Minimum 6 characters</p>
                        </div>

                        <div>
                            <Button
                                type="submit"
                                className="w-full bg-[[#FF5722]] hover:bg-[#E64A19] text-white py-5"
                                disabled={isLoading}
                            >
                                {isLoading ? "Creating Account..." : "Create Free Account"}
                            </Button>
                        </div>
                    </form>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-600" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-[#1E1E1E] px-2 text-muted-foreground">
                                or continue with
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <Button variant="outline" className="w-full bg-white text-black hover:bg-gray-200">
                            Google
                        </Button>
                        <Button variant="outline" className="w-full bg-[#5865F2] text-white hover:bg-[#4752C4]">
                            Discord
                        </Button>
                        <Button variant="outline" className="w-full bg-black text-white border-gray-600 hover:bg-gray-900">
                            X
                        </Button>
                    </div>

                    <div className="mt-6 text-center text-sm">
                        <p className="text-muted-foreground">
                            Already have an account?{" "}
                            <button onClick={switchToLogin} className="text-[[#FF5722]] hover:underline">
                                Sign in
                            </button>
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}