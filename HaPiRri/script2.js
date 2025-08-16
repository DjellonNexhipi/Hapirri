const btn = document.getElementById('buttonsend');

document.getElementById('form')
 .addEventListener('submit', function(event) {
   event.preventDefault();

   btn.value = 'Rezervove';

   const serviceID = 'default_service';
   const templateID = 'template_94zxosi';

   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.value = 'Rezervo';
      alert('Sent!');
    }, (err) => {
      btn.value = 'Rezervo';
      alert(JSON.stringify(err));
    });
});