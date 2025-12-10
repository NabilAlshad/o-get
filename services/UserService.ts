const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

export async function getUsers() {
  try {
    const res = await fetch(`${baseUrl}/api/users/2`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": `${apiKey}`,
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch user data");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
}
