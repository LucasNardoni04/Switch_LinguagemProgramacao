let genero = prompt(`Escolha a linguagem que deseja aprender:
1 - Python
2 - JavaScript
3 - Java`)

let ling = document.getElementById("linguagem");
let textoRoad = document.getElementById("textoRoad")
let link = document.getElementById("linkRoadMap");

switch (genero) {
    case "1":
        ling.textContent += "Python!";
        link.href = "https://roadmap.sh/python";
        break;
    case "2":
        ling.textContent += "JavaScript!";
        link.href = "https://roadmap.sh/javascript";
        break;
    case "3":
        ling.textContent += "Java!";
        link.href = "https://roadmap.sh/java";
        break;
    default:
        ling.textContent = "Escolha inválida! Digite um número de 1 a 6.";
        textoRoad.textContent = "";
        link.textContent = "";
}