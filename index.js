
fetch("https://api.ipify.org/?format=json")
.then(response => response.json())
    .then(data => {
        const ip = data.ip;
        fetch(`https://ipapi.co/${ip}/json/`)
            .then(response => response.json())
            .then(dataip => {
                // console.log(dataip);
                const latitude = dataip.latitude;
                const longitude = dataip.longitude;
                const district = dataip.region;
                const city = dataip.city;
                const country = dataip.country_name;
                console.log(city)

                // op

                        // op
                        
                        // console.log(lat, lon);
                    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,cloud_cover,rain`)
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
                            const temp_val = document.getElementById('temp');
                            const place_val = document.getElementById('place');
                            const con_val = document.getElementById('par');
                            const date_val = document.getElementById('date');
                            const icon = document.getElementById('icons');
                            const place = city + ' ,' + district;
                            const today = new Date();
                            const options = {
                                month: 'long',
                                day: 'numeric'
                            };
                            const date = today.toLocaleDateString('en-US', options)

                            // actions of var
                            temp_val.textContent = temp + '°';
                            place_val.textContent = place;
                            con_val.textContent = country;
                            date_val.textContent = date;
                            console.log(temp);

                            // const cloud = 51;

                            if (cloud <= 10) {
                                console.log("sunny")
                                icon.innerHTML = '<div class="sunny"></div>'
                            }
                            else if (cloud >= 10 && cloud <= 50) {
                                console.log("Partial Cloudy")
                                icon.innerHTML = '<div class="partly_cloudy"><div class="partly_cloudy__sun"></div><div class="partly_cloudy__cloud"></div></div>'
                            }
                            else if (cloud > 50) {
                                console.log("Cloudy")
                                icon.innerHTML = '<div class="cloudy"></div>'
                            }

                        })
                        .catch(error => {
                            console.error('There was a problem with the fetch operation:', error);
                        });
    });
        console.log(ip);

    });

// const cloud = data.current.cloud_cover;
