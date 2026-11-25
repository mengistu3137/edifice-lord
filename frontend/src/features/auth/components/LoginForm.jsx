import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/auth.schema.js";
import { useAuth } from "../hooks/useAuth.js";
import { Input } from "../../../components/ui/Input.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import { Mail, Lock, LogIn } from "lucide-react";

export function LoginForm() {
	const { login, isLoggingIn } = useAuth();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const onSubmit = (values) => {
		login(values);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			<Input
				label="Email Address"
				type="email"
				placeholder="fuad@gmail.com"
				icon={Mail}
				error={errors.email?.message}
				disabled={isLoggingIn}
				{...register("email")}
			/>

			<Input
				label="Password"
				type="password"
				placeholder="••••••••"
				icon={Lock}
				error={errors.password?.message}
				disabled={isLoggingIn}
				{...register("password")}
			/>

			<div className="pt-2">
				<Button
					type="submit"
					variant="primary"
					size="md"
					className="w-full"
					isLoading={isLoggingIn}
					icon={LogIn}
				>
					Sign In 
				</Button>
			</div>
		</form>
	);
}