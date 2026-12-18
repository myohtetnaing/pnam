

// ဥပမာ - လ ၁၂ လစာအတွက် key များကို array ဖြင့် သတ်မှတ်ခြင်း
const yearMonths = {
    "2018" : ['dec1', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov','dec2'],
    "2019" : ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov','dec']
};

 const monthLabels = {
    'dec1' : 'ဒီဇင်ဘာ',
    'jan' : 'ဇန်နဝါရီ',
    'feb' : 'ဖေဖော်ဝါရီ',
    'mar': 'မတ်', 
    'apr' : 'ဧပြီ',
	'may' : 'မေ',
	'jun' : 'ဇွန်',
	'jul' : 'ဇူလိုင်၊',
	'aug' : 'သြဂုတ်',
	'sep' : 'စက်တင်ဘာ',
	'oct' : 'အောက်တိုဘာ',
	'nov' : 'နိုဝင်ဘာ',
    'dec2' : 'ဒီဇင်ဘာ',
    'dec' : 'ဒီဇင်ဘာ'
				
}; 


// နှစ်အလိုက် ပြသမည့် Data များကို ဤနေရာတွင် ထည့်ပါ (Database သို့မဟုတ် API မှလည်း ခေါ်ယူနိုင်သည်)
const database = {
    "2018": [
        { name: "Myo Htet Naing", paid_month: 13, phone: "08-230-760-938" },
        { name: "Ko Min Maung", paid_month: 13, phone: "09-***-***-***" },
        { name: "Lin Lin Phyo", paid_month: 13, phone: "09-***-***-***" },
        { name: "Mar Mar Than", paid_month: 13, phone: "09-***-***-***" },
        { name: "Ma Myo Nwe", paid_month: 13, phone: "09-***-***-***" },
        { name: "Khin Htet Soe", paid_month: 13, phone: "09-***-***-***" },
        { name: "Ko Soe Win", paid_month: 1, phone: "09-***-***-***" },
        { name: "Mg Myo Set", paid_month: 11, phone: "09-***-***-***" },
        { name: "Ashin Thubawka", paid_month: 13, phone: "09-***-***-***" },
        { name: "Ashin Dhamasara", paid_month: 5, phone: "09-***-***-***" },
        { name: "Ashin Seindasara", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ashin Panyarbala", paid_month: 12, phone: "09-***-***-***" },
        { name: "Daw Pan Thein Khin", paid_month: 5, phone: "09-***-***-***" },
        { name: " Daw Yu Yu  Swe", paid_month: 5, phone: "09-***-***-***" },
        { name: "Zin Cho Htet", paid_month: 4, phone: "09-***-***-***" },
        { name: "Khin Cho Lin", paid_month: 7, phone: "09-***-***-***" },
        { name: "Nyein Chan Ko", paid_month: 9, phone: "09-***-***-***" },
        { name: "Thein Zaw Htun", paid_month: 2, phone: "09-***-***-***" },
        { name: "Ko Lin Soe", paid_month: 3, phone: "09-***-***-***" },
        { name: "Myo Myat Thu", paid_month: 2, phone: "09-***-***-***" },
        { name: "Tun Ko Ko", paid_month: 2, phone: "09-***-***-***" },
        { name: "Aung Naing Zaw", paid_month: 4, phone: "09-***-***-***" },
        { name: "Ye Kyaw Than", paid_month: 1, phone: "09-***-***-***" },
        { name: "Myint Zaw Win", paid_month: 2, phone: "09-***-***-***" },
        { name: "Soe Win Htun", paid_month: 2, phone: "09-***-***-***" },
        { name: "U Tun Lin", paid_month: 5, phone: "09-***-***-***" },
        { name: "Htun Naing Soe", paid_month: 6, phone: "09-***-***-***" },
        { name: "  Khin Zaw Win", paid_month: 6, phone: "09-***-***-***" },
        { name: " Khant Wint Aung", paid_month: 5, phone: "09-***-***-***" },
        { name: "Myo Nay Htun", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aung Ko Than", paid_month: 2, phone: "09-***-***-***" },
        { name: "Aung Myo Htet", paid_month: 1, phone: "09-***-***-***" },
        { name: "Nandar Soe", paid_month: 9, phone: "09-***-***-***" },
        { name: "Moe Thein Kyi", paid_month: 1, phone: "09-***-***-***" },
        { name: "Than Win Zaw", paid_month: 4, phone: "09-***-***-***" },
        { name: "Aung Ky", paid_month: 2, phone: "09-***-***-***" },
        { name: "Than Tin Maung", paid_month: 1, phone: "09-***-***-***" },
        { name: "Hlaing Hlaing Phyo", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aye Nandar Soe", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aye Thandar Myint", paid_month: 7, phone: "09-***-***-***" },
        { name: "Mi Mi San", paid_month: 12, phone: "09-***-***-***" },
        { name: "Zin Mar Lwin", paid_month: 9, phone: "09-***-***-***" },
        { name: "San Yuu Khin", paid_month: 12, phone: "09-***-***-***" },
        { name: "Myo Myo", paid_month: 9, phone: "09-***-***-***" },
        { name: "Sandar Myint", paid_month: 12, phone: "09-***-***-***" },
        { name: "Thein May", paid_month: 9, phone: "09-***-***-***" },
        { name: "Khin Thandar Phyo", paid_month: 2, phone: "09-***-***-***" },
        { name: "Moe Moe Than", paid_month: 11, phone: "09-***-***-***" },
        { name: "Hla Hla Tin", paid_month: 6, phone: "09-***-***-***" },
        { name: "Hla Khin Yee", paid_month: 1, phone: "09-***-***-***" },
        { name: " Shwe Zin Htun", paid_month: 1, phone: "09-***-***-***" },
        { name: "Khin Mya Shwe", paid_month: 1, phone: "09-***-***-***" },
        { name: "Myo Min Soe", paid_month: 3, phone: "09-***-***-***" },
        { name: "Tin Tin  Tun", paid_month: 2, phone: "09-***-***-***" }

    ],
    "2019": [
        { name: "Myo Htet Naing", paid_month: 12, phone: "08-230-760-938" },
        { name: "Ko Min Maung", paid_month: 12, phone: "09-***-***-***" },
        { name: "Lin Lin Phyo", paid_month: 12, phone: "09-***-***-***" },
        { name: "Mar Mar Than", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ma Myo Nwe", paid_month: 12, phone: "09-***-***-***" },
        { name: "Khin Htet Soe", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ko Soe Win", paid_month: 1, phone: "09-***-***-***" },
        { name: "Mg Myo Set", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ashin Thubawka", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ashin Dhamasara", paid_month: 5, phone: "09-***-***-***" },
        { name: "Ashin Seindasara", paid_month: 12, phone: "09-***-***-***" },
        { name: "Ashin Panyarbala", paid_month: 12, phone: "09-***-***-***" },
        { name: "Daw Pan Thein Khin", paid_month: 5, phone: "09-***-***-***" },
        { name: " Daw Yu Yu  Swe", paid_month: 5, phone: "09-***-***-***" },
        { name: "Zin Cho Htet", paid_month: 4, phone: "09-***-***-***" },
        { name: "Khin Cho Lin", paid_month: 7, phone: "09-***-***-***" },
        { name: "Nyein Chan Ko", paid_month: 9, phone: "09-***-***-***" },
        { name: "Thein Zaw Htun", paid_month: 2, phone: "09-***-***-***" },
        { name: "Ko Lin Soe", paid_month: 3, phone: "09-***-***-***" },
        { name: "Myo Myat Thu", paid_month: 2, phone: "09-***-***-***" },
        { name: "Tun Ko Ko", paid_month: 2, phone: "09-***-***-***" },
        { name: "Aung Naing Zaw", paid_month: 4, phone: "09-***-***-***" },
        { name: "Ye Kyaw Than", paid_month: 1, phone: "09-***-***-***" },
        { name: "Myint Zaw Win", paid_month: 2, phone: "09-***-***-***" },
        { name: "Soe Win Htun", paid_month: 2, phone: "09-***-***-***" },
        { name: "U Tun Lin", paid_month: 5, phone: "09-***-***-***" },
        { name: "Htun Naing Soe", paid_month: 6, phone: "09-***-***-***" },
        { name: "  Khin Zaw Win", paid_month: 6, phone: "09-***-***-***" },
        { name: " Khant Wint Aung", paid_month: 5, phone: "09-***-***-***" },
        { name: "Myo Nay Htun", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aung Ko Than", paid_month: 2, phone: "09-***-***-***" },
        { name: "Aung Myo Htet", paid_month: 1, phone: "09-***-***-***" },
        { name: "Nandar Soe", paid_month: 9, phone: "09-***-***-***" },
        { name: "Moe Thein Kyi", paid_month: 1, phone: "09-***-***-***" },
        { name: "Than Win Zaw", paid_month: 4, phone: "09-***-***-***" },
        { name: "Aung Ky", paid_month: 2, phone: "09-***-***-***" },
        { name: "Than Tin Maung", paid_month: 1, phone: "09-***-***-***" },
        { name: "Hlaing Hlaing Phyo", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aye Nandar Soe", paid_month: 5, phone: "09-***-***-***" },
        { name: "Aye Thandar Myint", paid_month: 7, phone: "09-***-***-***" },
        { name: "Mi Mi San", paid_month: 12, phone: "09-***-***-***" },
        { name: "Zin Mar Lwin", paid_month: 9, phone: "09-***-***-***" },
        { name: "San Yuu Khin", paid_month: 12, phone: "09-***-***-***" },
        { name: "Myo Myo", paid_month: 9, phone: "09-***-***-***" },
        { name: "Sandar Myint", paid_month: 12, phone: "09-***-***-***" },
        { name: "Thein May", paid_month: 9, phone: "09-***-***-***" },
        { name: "Khin Thandar Phyo", paid_month: 2, phone: "09-***-***-***" },
        { name: "Moe Moe Than", paid_month: 11, phone: "09-***-***-***" },
        { name: "Hla Hla Tin", paid_month: 6, phone: "09-***-***-***" },
        { name: "Hla Khin Yee", paid_month: 1, phone: "09-***-***-***" },
        { name: " Shwe Zin Htun", paid_month: 1, phone: "09-***-***-***" },
        { name: "Khin Mya Shwe", paid_month: 1, phone: "09-***-***-***" },
        { name: "Myo Min Soe", paid_month: 3, phone: "09-***-***-***" },
        { name: "Tin Tin  Tun", paid_month: 2, phone: "09-***-***-***" }
    ],
};

const yearFees = {
    "2018" : 2000,
    "2019" : 1000
};

function showData(year) {
    // ၁။ ခေါင်းစဉ်စာသားကို ပြောင်းလဲရန်
    document.getElementById("year-title").innerText = year;
    // ၂။ Table Body ကို ရှင်းထုတ်ရန်
    const tableBody = document.getElementById("table-body");
    tableBody.innerHTML = "";

    const currentFee = yearFees[year] || 2000;
    const months = yearMonths[year] || []

    const headerRow = document.getElementById("table-header");
    if(headerRow){
        let headersHTML = `
        <th>စဉ်</th>	
        <th>အမည်</th>
        `;
        months.forEach( m =>{
            headersHTML += `<th>${monthLabels[m] || m }</th>`;
        });
        headersHTML += `
        <th>စုစုပေါင်း</th>
        <th>ငွေသွင်းခြင်း</th>
		<th>ဖုန်းနံပါတ်</th>
        `;
        headerRow.innerHTML = headersHTML;
        						
								
							
    }

    // ၃။ သက်ဆိုင်ရာနှစ်အတွက် Data ရှိမရှိ စစ်ဆေးပြီး Table ထဲသို့ ထည့်ရန်
    if (database[year]) {
        const rows = database[year].map((item , index)=> {

            const month_cells = months.map((m,mIndex)=>{
                if(mIndex < item.paid_month){
                        return`<td>${currentFee.toLocaleString()}</td>`
                }else{
                     return`<td>-</td>`
                }

            }).join("");

            const total_amount = (item.paid_month * currentFee).toLocaleString();
            const targetYear = (year == 2018 ) ? 13 : 12;     
            const isComplete = Number(item.paid_month) == targetYear;
            const countColor = isComplete ? "#bcf3bc": "#f1f19f";

         
            return `<tr>
                        <td>${index + 1}</td>
                        <td style="text-align:left">${item.name}</td>
                        ${month_cells}
                        <td>${total_amount}</td>
                        <td style="background:${countColor}">${item.paid_month}</td>
                        <td>${item.phone}</td>                           
                    </tr>`
        }).join("");
            tableBody.innerHTML = rows;
    } else if(year == 'expend'){
        tableBody.innerHTML = `<tr><td colspan="4">Expend page</td></tr>`;
    } else if(year == 'members'){
        tableBody.innerHTML = `<tr><td colspan="4">Members page</td></tr>`;
    } else if(year == 'about'){
        tableBody.innerHTML = `<tr><td colspan="4">about page</td></tr>`;
    }else {
        tableBody.innerHTML = `<tr><td colspan="4">ဒေတာ မရှိသေးပါ</td></tr>`;
    }

    // ၄။ Active Button ပုံစံပြောင်းရန် (CSS styling အတွက်)
    let buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
}

// ပထမဆုံး ဖွင့်ချင်းမှာ 2018 Data ကို အလိုအလျောက် ပြသထားရန်
window.onload = function() {
    showData('2018');
};