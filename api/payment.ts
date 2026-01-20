import {api, DefaultErrorHandler, Message} from "@/api/api";

export async function InitPayment(amount: number, returnUrl: string, setMessage: (msg: Message) => void): Promise<string | null> {
    try {
        // Мы не передаем user_id явно, если на бэке есть middleware, который берет его из токена.
        // Но если в PaymentService middleware еще нет (как в примере выше), то передаем.
        // Для надежности берем из стора, но в идеале бэк должен брать из контекста.
        const userStr = localStorage.getItem("user");
        const user = userStr ? JSON.parse(userStr) : null;

        if (!user) throw new Error("User not found");

        const res = await api.post("/payment/pay/init", {
            user_id: user.id,
            amount: amount,
            return_url: returnUrl
        });

        return res.data.confirmation_url;
    } catch (e: any) {
        DefaultErrorHandler(setMessage)(e);
        return null;
    }
}