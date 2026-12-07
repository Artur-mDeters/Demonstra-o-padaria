const dialog = document.querySelector('#whatsapp-demo');
const message = document.querySelector('#mensagem-whatsapp');
const orderLinks = document.querySelectorAll('[data-order]');
const messages = {
  geral: 'Olá! Gostaria de fazer uma encomenda. Posso consultar as opções e combinar a retirada?',
  paes: 'Olá! Quais pães estão disponíveis hoje? Gostaria de reservar para retirar no balcão.',
  bolos: 'Olá! Quais sabores de bolo inteiro vocês têm? Gostaria de consultar o valor e o prazo.',
  salgados: 'Olá! Gostaria de consultar as opções e os tamanhos das bandejas de salgados.',
};

if (typeof dialog?.showModal === 'function' && message) {
  for (const link of orderLinks) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      event.preventDefault();
      message.textContent = messages[link.dataset.order] ?? messages.geral;
      dialog.showModal();
    });
  }
}
