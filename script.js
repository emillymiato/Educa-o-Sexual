document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contato-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert("Formulário enviado com sucesso!");
    });
  }
});