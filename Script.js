async function loadBuses() {

  let response =
    await fetch('https://YOUR-RENDER-URL.onrender.com/buses');

  let buses = await response.json();

  let container =
    document.getElementById('busContainer');

  container.innerHTML = '';



  buses.forEach(bus => {

    let card = document.createElement('div');

    card.className = 'bus-card';



    card.innerHTML = `

      <img src="${bus.image}">

      <div class="bus-info">

        <h2>${bus.company}</h2>

        <p>📍 ${bus.from} → ${bus.to}</p>

        <p>⏱ Duration: ${bus.duration}</p>

        <p>🕒 Departure: ${bus.departure}</p>

        <p>💵 Price: K${bus.price}</p>

        <p>💺 Seats Remaining: ${bus.seats}</p>

        <button onclick="bookTicket()">

          Book Ticket

        </button>

      </div>

    `;



    container.appendChild(card);

  });

}



function generateTicketCode() {

  let code = '';

  for(let i = 0; i < 15; i++) {

    code += Math.floor(Math.random() * 10);

  }

  return code;

}



function bookTicket() {

  let ticket = generateTicketCode();



  alert(

    'BOOKING SUCCESSFUL\\n\\n' +

    'Ticket Code: ' + ticket

  );

}



loadBuses();