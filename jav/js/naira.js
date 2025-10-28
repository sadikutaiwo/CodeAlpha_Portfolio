// Global variable to store conversion results
        let conversionResults = null;
        
        function convertCurrency() {
            let ngn_amount = document.getElementById("input").value;
            
            // Input validation
            if (!ngn_amount || isNaN(ngn_amount) || ngn_amount <= 0) {
                alert("Please enter a valid positive number");
                return;
            }
            
            // Convert to number
            ngn_amount = parseFloat(ngn_amount);
            
            fetch("https://api.exchangerate-api.com/v4/latest/NGN")
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    console.log(data);
                    
                    // Check if API returned valid data
                    if (!data.rates) {
                        throw new Error("Invalid API response - no rates data");
                    }
                    
                    const dollar = ngn_amount * data.rates.USD;
                    const euro = ngn_amount * data.rates.EUR;
                    const pound = ngn_amount * data.rates.GBP;
                    const yen = ngn_amount * data.rates.JPY;
                    
                    // Store results for CSV export
                    conversionResults = {
                        inputAmount: ngn_amount,
                        usd: dollar,
                        eur: euro,
                        gbp: pound,
                        jpy: yen,
                        timestamp: new Date().toLocaleString()
                    };
                    
                    // Display results with proper formatting
                    document.getElementById("demo").innerHTML = dollar.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }) + " USD";
                    
                    document.getElementById("demo2").innerHTML = euro.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }) + " EUR";
                    
                    document.getElementById("demo3").innerHTML = pound.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }) + " GBP";
                    
                    document.getElementById("demo4").innerHTML = yen.toLocaleString(undefined, {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                    }) + " JPY";
                    
                    // Enable CSV export button
                    document.getElementById("csvButton").disabled = false;
                })
                .catch(error => {
                    console.error("Currency conversion error:", error);
                    alert("Error fetching exchange rates. Please try again later.");
                });
        }
        
        function exportToCSV() {
            if (!conversionResults) {
                alert("Please convert currency first!");
                return;
            }
            
            // Create CSV content
            const csvHeader = "Timestamp,NGN Amount,USD,EUR,GBP,JPY\n";
            const csvRow = `"${conversionResults.timestamp}",${conversionResults.inputAmount},${conversionResults.usd.toFixed(2)},${conversionResults.eur.toFixed(2)},${conversionResults.gbp.toFixed(2)},${conversionResults.jpy.toFixed(0)}\n`;
            
            const csvContent = csvHeader + csvRow;
            
            // Create and download CSV file
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement("a");
            
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute("href", url);
                link.setAttribute("download", `currency_conversion_${new Date().toISOString().split('T')[0]}.csv`);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                // alert("Your browser doesn't support CSV download. Please try a different browser.");
            }
        }