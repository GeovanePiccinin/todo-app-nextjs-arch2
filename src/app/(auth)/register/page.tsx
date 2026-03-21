import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
          Criar conta
        </h1>
        <RegisterForm />
      </div>
    </div>
  );
}
