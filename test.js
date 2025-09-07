const button = document.getElementById('btn');
const place2 = document.getElementById('cityplace');

button.addEventListener('click', place1);
function place1() {
    const place2 = document.getElementById('cityplace');
    const place = place2.value;
    console.log(place);
    fetchapi(place);
}

function fetchapi(place) {
    // console.log(place);
    fetch(`https://nominatim.openstreetmap.org/search?q=${place}&format=json&limit=1`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json(); // Parse JSON data from response
        })
        .then(data => {
            const val = data[0];
            const lat = val.lat;
            const lon = val.lon;
            const city = val.name;
            function splitSections(str) {
                return str.split(',').map(section => section.trim());
            }
            function getLastElement(arr) {
                return arr[arr.length - 1];
            }
            const input = val.display_name;
            let sections = splitSections(input);
            let country = getLastElement(sections);
            console.log(lat, lon)
            // console.log(data); // Handle the data from the API here

            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,cloud_cover,rain`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json(); // Or .text(), .blob(), etc., depending on the content type
                })
                .then(data => {
                    //  varisbles

                    const temp = data.current.temperature_2m;
                    const cloud = data.current.cloud_cover;
                    const rain = data.current.rain;
                    // const district = data.current.district;
                    const temp_val = document.getElementById('temp_in');
                    const place_val = document.getElementById('place_in');
                    const con_val = document.getElementById('par_in');
                    const date_val = document.getElementById('date_in');
                    const iconin = document.getElementById('iconin');
                    const place1 = city + ' ,' ;
                    const today = new Date();
                    const options = {
                        month: 'long',
                        day: 'numeric'
                    };
                    const date = today.toLocaleDateString('en-US', options)

                    // actions of var
                    temp_val.textContent = temp + '°';
                    place_val.textContent = place1;
                    con_val.textContent = country;
                    date_val.textContent = date;
                    console.log(temp);

                    // const cloud = 51;

                    if (cloud <= 10) {
                        console.log("sunny")
                        iconin.innerHTML = '<div class="sunny"></div>'
                    }
                    else if (cloud >= 10 && cloud <= 50) {
                        console.log("Partial Cloudy")
                        iconin.innerHTML = '<div class="partly_cloudy"><div class="partly_cloudy__sun"></div><div class="partly_cloudy__cloud"></div></div>'
                    }
                    else if (cloud > 50) {
                        console.log("Cloudy")
                        iconin.innerHTML = '<div class="cloudy"></div>'
                    }

                })
                .catch(error => {
                    console.error('There was a problem with the fetch operation:', error);
                });

        })
        .catch(error => {
            console.error('There was a problem with the fetch operation:', error);
        });
}




// const intervalId = setInterval(fetchAPI, 4000);
// clearInterval(intervalId);

// clearInterval(intervalId);