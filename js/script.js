const alertPlaceholder = document.getElementById('liveAlertPlaceholder');

const appendAlert = (message, type) => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>',
  ].join('');

  alertPlaceholder.append(wrapper);
};

// Select ALL buttons with class "liveAlertBtn"
const alertButtons = document.querySelectorAll('.liveAlertBtn');

alertButtons.forEach((button) => {
  button.addEventListener('click', (e) => {
    e.preventDefault(); // stop page reload if it's an <a>
    appendAlert('An item was added to your cart!', 'success');
  });
});
