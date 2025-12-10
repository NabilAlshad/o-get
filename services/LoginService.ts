
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

export const LoginService = async (email: string, password: string) => {
  try {
    const res = await fetch(`/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey || "",
      },
      credentials: "include", 
      body: JSON.stringify({ email, password }),
    });

    // if (!res.ok) {
    //   throw new Error("Failed to login");
    // }
      const data = res?.json();
    return data;
  } catch (error) {
    console.error("Login failed", error);
    throw error;
  }
};
