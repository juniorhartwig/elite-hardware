 const form = document.getElementById("formulario");

form.addEventListener("submit",function(event){
	event.preventDefault();
	
	const nome=document.getElementById("nome").value.trim;
	const email=document.getElementById("email").value.trim;
	const senha=document.getElementById("senha").value.trim;
	
	
	console.log("Nome", nome);
	console.log("email", email);
	console.log("Senha", senha);

	
	if (!nome || !email || !senha ){
		alert("é necessário que todos os campos estejam preenchidos!")
	} else{
		document.getElementById("mensagem").textContent = "cadastro realizado com sucesso!"
	}
});