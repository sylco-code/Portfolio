import { useEffect, useState } from "react"

function Button() {

const [darkMode, setDarkMode] = useState(
localStorage.theme === "dark"
)

useEffect(() => {

if (darkMode) {
document.documentElement.classList.add("dark")
localStorage.theme = "dark"
} else {
document.documentElement.classList.remove("dark")
localStorage.theme = "light"
}

}, [darkMode])

return (

<button
onClick={() => setDarkMode(!darkMode)}
className="px-4 py-2 border rounded cursor-pointer"
>
{darkMode ? "Light mode" : "Dark mode"}
</button>

)

}

export default Button