/**
 * Updates all route distances from verified Excel data
 * Then recalculates fares based on vehicle per-km rates
 */
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// Verified distances from Excel file
// Format: 'Origin|Destination': km
const DISTANCES = {
// ── ABU ──────────────────────────────────────────────────────────────────────
'Abu|Ahmedabad':223,'Abu|Ajmer':334,'Abu|Alang':490,'Abu|Ambaji':38,'Abu|Amreli':486,
'Abu|Anand':292,'Abu|Ankleshwar':423,'Abu|Bagasara':523,'Abu|Bagodara':309,'Abu|Balasinor':231,
'Abu|Balotra':166,'Abu|Bardoli':505,'Abu|Barmer':237,'Abu|Bawla':243,'Abu|Beawar':288,
'Abu|Bharuch':420,'Abu|Bhavnagar':380,'Abu|Bhilwara':275,'Abu|Bhuj':420,'Abu|Bikaner':490,
'Abu|Borsad':313,'Abu|Botad':368,'Abu|Chandigarh':990,'Abu|Chittorgarh':235,'Abu|Dahej':430,
'Abu|Dahod':340,'Abu|Dakor':270,'Abu|Daman':570,'Abu|Deesa':80,'Abu|Delhi':850,
'Abu|Delvada':170,'Abu|Dholka':245,'Abu|Dhrangadhra':280,'Abu|Dwarka':602,
'Abu|Gandhidham':370,'Abu|Gandhinagar':210,'Abu|Godhra':273,'Abu|Gondal':463,
'Abu|Halol':315,'Abu|Halvad':315,'Abu|Himatnagar':145,'Abu|Idar':115,
'Abu|Jaipur':495,'Abu|Jaisalmer':420,'Abu|Jamnagar':470,'Abu|Jasdan':415,'Abu|Jetpur':490,
'Abu|Jodhpur':265,'Abu|Junagadh':530,'Abu|Kadi':180,'Abu|Kalol':192,'Abu|Kandla':380,
'Abu|Kapadvanj':228,'Abu|Karjan':350,'Abu|Kathlal':255,'Abu|Keshod':570,
'Abu|Khambhaliya':580,'Abu|Khambhat':322,'Abu|Kheda':262,'Abu|Kodinar':597,'Abu|Kota':445,
'Abu|Kutch':420,'Abu|Limdi':330,'Abu|Luni':250,'Abu|Mahuva':460,'Abu|Manavadar':560,
'Abu|Mandvi':470,'Abu|Mehsana':155,'Abu|Modasa':170,'Abu|Morbi':371,
'Abu|Mumbai Airport':742,'Abu|Mumbai Central':755,'Abu|Mundra':425,'Abu|Nadiad':279,
'Abu|Navsari':490,'Abu|Nizar':510,'Abu|Okha':640,'Abu|Palanpur':70,'Abu|Pali':230,
'Abu|Palitana':420,'Abu|Patan':123,'Abu|Porbandar':610,'Abu|Pune':850,'Abu|Radhanpur':161,
'Abu|Rajkot':435,'Abu|Rajsamand':195,'Abu|Ranip':214,'Abu|Sachin':494,'Abu|Sanand':224,
'Abu|Savarkundla':470,'Abu|Sihor':440,'Abu|Sirohi':51,'Abu|Somnath':611,'Abu|Songadh':523,
'Abu|Surat':470,'Abu|Surendranagar':298,'Abu|Talaja':488,'Abu|Thane':726,'Abu|Tharad':150,
'Abu|Udaipur':165,'Abu|Una':551,'Abu|Unjha':121,'Abu|Upleta':533,'Abu|Vadnagar':111,
'Abu|Vadodara':334,'Abu|Vallabh Vidyanagar':294,'Abu|Valsad':530,'Abu|Vapi':570,
'Abu|Veraval':645,'Abu|Viramgam':226,'Abu|Visnagar':120,'Abu|Vyara':510,
'Abu|Wadhwan':275,'Abu|Wankaner':410,
// ── AHMEDABAD ────────────────────────────────────────────────────────────────
'Ahmedabad|Abu':230,'Ahmedabad|Ajmer':535,'Ahmedabad|Alang':230,'Ahmedabad|Ambaji':193,
'Ahmedabad|Amreli':270,'Ahmedabad|Anand':78,'Ahmedabad|Ankleshwar':208,
'Ahmedabad|Bagasara':310,'Ahmedabad|Bagodara':97,'Ahmedabad|Balasinor':120,
'Ahmedabad|Balotra':402,'Ahmedabad|Bardoli':274,'Ahmedabad|Barmer':390,'Ahmedabad|Bawla':41,
'Ahmedabad|Beawar':490,'Ahmedabad|Bharuch':205,'Ahmedabad|Bhavnagar':185,
'Ahmedabad|Bhilwara':420,'Ahmedabad|Bhuj':370,'Ahmedabad|Bikaner':670,'Ahmedabad|Borsad':105,
'Ahmedabad|Botad':175,'Ahmedabad|Chandigarh':1150,'Ahmedabad|Chittorgarh':385,
'Ahmedabad|Dahej':265,'Ahmedabad|Dahod':235,'Ahmedabad|Dakor':99,'Ahmedabad|Daman':366,
'Ahmedabad|Deesa':185,'Ahmedabad|Delhi':1011,'Ahmedabad|Delwara':310,'Ahmedabad|Dholka':53,
'Ahmedabad|Dhrangadhra':145,'Ahmedabad|Dwarka':479,'Ahmedabad|Gandhidham':315,
'Ahmedabad|Gandhinagar':31,'Ahmedabad|Godhra':170,'Ahmedabad|Gondal':276,
'Ahmedabad|Halol':142,'Ahmedabad|Halvad':171,'Ahmedabad|Himatnagar':92,'Ahmedabad|Idar':125,
'Ahmedabad|Jaipur':670,'Ahmedabad|Jaisalmer':555,'Ahmedabad|Jamnagar':348,
'Ahmedabad|Jasdan':223,'Ahmedabad|Jetpur':301,'Ahmedabad|Jodhpur':427,
'Ahmedabad|Junagadh':338,'Ahmedabad|Kadi':49,'Ahmedabad|Kalol':41,'Ahmedabad|Kandla':322,
'Ahmedabad|Kapadvanj':86,'Ahmedabad|Karjan':153,'Ahmedabad|Kathlal':75,
'Ahmedabad|Keshod':373,'Ahmedabad|Khambhaliya':410,'Ahmedabad|Khambhat':98,
'Ahmedabad|Kheda':45,'Ahmedabad|Kodinar':420,'Ahmedabad|Kota':545,'Ahmedabad|Kutch':355,
'Ahmedabad|Limdi':114,'Ahmedabad|Luni':403,'Ahmedabad|Mahuva':290,
'Ahmedabad|Manavadar':372,'Ahmedabad|Mandvi':401,'Ahmedabad|Mehsana':90,
'Ahmedabad|Modasa':137,'Ahmedabad|Morbi':225,'Ahmedabad|Mumbai Airport':535,
'Ahmedabad|Mumbai Central':551,'Ahmedabad|Mundra':355,'Ahmedabad|Nadiad':63,
'Ahmedabad|Navsari':300,'Ahmedabad|Nizar':315,'Ahmedabad|Okha':499,'Ahmedabad|Palanpur':158,
'Ahmedabad|Pali':425,'Ahmedabad|Palitana':266,'Ahmedabad|Patan':125,
'Ahmedabad|Porbandar':445,'Ahmedabad|Pune':618,'Ahmedabad|Radhanpur':185,
'Ahmedabad|Rajkot':245,'Ahmedabad|Rajsamand':335,'Ahmedabad|Ranip':11,
'Ahmedabad|Sachin':279,'Ahmedabad|Sanand':31,'Ahmedabad|Savarkundla':285,
'Ahmedabad|Sihor':236,'Ahmedabad|Sirohi':275,'Ahmedabad|Somnath':435,'Ahmedabad|Songadh':309,
'Ahmedabad|Surat':269,'Ahmedabad|Surendranagar':138,'Ahmedabad|Talaja':275,
'Ahmedabad|Thane':511,'Ahmedabad|Tharad':225,'Ahmedabad|Udaipur':250,'Ahmedabad|Una':384,
'Ahmedabad|Unjha':123,'Ahmedabad|Upleta':343,'Ahmedabad|Vadnagar':121,
'Ahmedabad|Vadodara':127,'Ahmedabad|Vallabh Vidyanagar':91,'Ahmedabad|Valsad':342,
'Ahmedabad|Vapi':367,'Ahmedabad|Veraval':425,'Ahmedabad|Viramgam':72,
'Ahmedabad|Visnagar':105,'Ahmedabad|Vyara':309,'Ahmedabad|Wadhwan':132,
'Ahmedabad|Wankaner':225,
// ── AJMER ────────────────────────────────────────────────────────────────────
'Ajmer|Abu':334,'Ajmer|Ahmedabad':518,'Ajmer|Alang':802,'Ajmer|Ambaji':361,
'Ajmer|Amreli':797,'Ajmer|Anand':584,'Ajmer|Ankleshwar':715,'Ajmer|Bagasara':815,
'Ajmer|Bagodara':615,'Ajmer|Balasinor':523,'Ajmer|Balotra':278,'Ajmer|Bardoli':781,
'Ajmer|Barmer':368,'Ajmer|Bawla':551,'Ajmer|Beawar':60,'Ajmer|Bharuch':706,
'Ajmer|Bhavnagar':757,'Ajmer|Bhilwara':141,'Ajmer|Bhuj':846,'Ajmer|Bikaner':241,
'Ajmer|Borsad':605,'Ajmer|Botad':680,'Ajmer|Chandigarh':572,'Ajmer|Chittorgarh':201,
'Ajmer|Dahej':763,'Ajmer|Dahod':593,'Ajmer|Dakor':558,'Ajmer|Daman':873,'Ajmer|Deesa':402,
'Ajmer|Delhi':384,'Ajmer|Delvada':907,'Ajmer|Dholka':561,'Ajmer|Dhrangadhra':623,
'Ajmer|Dwarka':966,'Ajmer|Gandhidham':788,'Ajmer|Gandhinagar':491,'Ajmer|Godhra':565,
'Ajmer|Gondal':791,'Ajmer|Halol':586,'Ajmer|Halvad':658,'Ajmer|Himatnagar':426,
'Ajmer|Idar':393,'Ajmer|Jaipur':143,'Ajmer|Jaisalmer':425,'Ajmer|Jamnagar':835,
'Ajmer|Jasdan':739,'Ajmer|Jetpur':817,'Ajmer|Jodhpur':179,'Ajmer|Junagadh':854,
'Ajmer|Kadi':511,'Ajmer|Kalol':509,'Ajmer|Kandla':776,'Ajmer|Kapadvanj':521,
'Ajmer|Karjan':657,'Ajmer|Kathlal':573,'Ajmer|Keshod':889,'Ajmer|Khambhaliya':897,
'Ajmer|Khambhat':616,'Ajmer|Kheda':557,'Ajmer|Kodinar':909,'Ajmer|Kota':203,
'Ajmer|Kutch':843,'Ajmer|Limdi':624,'Ajmer|Luni':186,'Ajmer|Mahuva':834,
'Ajmer|Manavadar':865,'Ajmer|Mandvi':888,'Ajmer|Mehsana':472,'Ajmer|Modasa':456,
'Ajmer|Morbi':699,'Ajmer|Mumbai Airport':1035,'Ajmer|Mumbai Central':1048,
'Ajmer|Mundra':843,'Ajmer|Nadiad':572,'Ajmer|Navsari':807,'Ajmer|Nizar':766,
'Ajmer|Okha':951,'Ajmer|Palanpur':394,'Ajmer|Pali':167,'Ajmer|Palitana':782,
'Ajmer|Patan':451,'Ajmer|Porbandar':937,'Ajmer|Pune':1125,'Ajmer|Radhanpur':489,
'Ajmer|Rajkot':745,'Ajmer|Rajsamand':200,'Ajmer|Ranip':510,'Ajmer|Sachin':787,
'Ajmer|Sanand':534,'Ajmer|Savarkundla':834,'Ajmer|Sihor':752,'Ajmer|Sirohi':291,
'Ajmer|Somnath':937,'Ajmer|Songadh':816,'Ajmer|Surat':776,'Ajmer|Surendranagar':626,
'Ajmer|Talaja':800,'Ajmer|Thane':1019,'Ajmer|Tharad':461,'Ajmer|Udaipur':268,
'Ajmer|Una':900,'Ajmer|Unjha':443,'Ajmer|Upleta':859,'Ajmer|Vadnagar':435,
'Ajmer|Vadodara':627,'Ajmer|Vallabh Vidyanagar':586,'Ajmer|Valsad':850,
'Ajmer|Vapi':874,'Ajmer|Veraval':931,'Ajmer|Viramgam':554,'Ajmer|Visnagar':451,
'Ajmer|Vyara':816,'Ajmer|Wadhwan':625,'Ajmer|Wankaner':701,
// ── ALANG ────────────────────────────────────────────────────────────────────
'Alang|Abu':490,'Alang|Ahmedabad':286,'Alang|Ajmer':802,'Alang|Ambaji':462,
'Alang|Amreli':121,'Alang|Anand':298,'Alang|Ankleshwar':376,'Alang|Bagasara':158,
'Alang|Bagodara':193,'Alang|Balasinor':371,'Alang|Balotra':656,'Alang|Bardoli':442,
'Alang|Barmer':607,'Alang|Bawla':251,'Alang|Beawar':742,'Alang|Bharuch':366,
'Alang|Bhavnagar':49,'Alang|Bhilwara':676,'Alang|Bhuj':435,'Alang|Bikaner':914,
'Alang|Borsad':284,'Alang|Botad':122,'Alang|Chandigarh':1367,'Alang|Chittorgarh':646,
'Alang|Dahej':424,'Alang|Dahod':465,'Alang|Dakor':335,'Alang|Daman':534,
'Alang|Deesa':440,'Alang|Delhi':1165,'Alang|Delvada':198,'Alang|Dholka':248,
'Alang|Dhrangadhra':234,'Alang|Dwarka':423,'Alang|Gandhidham':376,'Alang|Gandhinagar':311,
'Alang|Godhra':392,'Alang|Gondal':192,'Alang|Halol':366,'Alang|Halvad':261,
'Alang|Himatnagar':376,'Alang|Idar':408,'Alang|Jaipur':907,'Alang|Jaisalmer':765,
'Alang|Jamnagar':328,'Alang|Jasdan':179,'Alang|Jetpur':194,'Alang|Jodhpur':694,
'Alang|Junagadh':219,'Alang|Kadi':307,'Alang|Kalol':307,'Alang|Kandla':365,
'Alang|Kapadvanj':338,'Alang|Karjan':318,'Alang|Kathlal':310,'Alang|Keshod':255,
'Alang|Khambhaliya':385,
'Amreli|Bagasara':33,'Amreli|Bagodara':189,'Bagasara|Amreli':33,'Bagasara|Ahmedabad':299,'Bagasara|Bagodara':207,
'Surat|Ahmedabad':269,'Surat|Vadodara':150,'Surat|Mumbai Airport':258,'Surat|Mumbai Central':273,'Surat|Bharuch':71,'Surat|Ankleshwar':65,'Surat|Bardoli':35,'Surat|Sachin':13,'Surat|Navsari':33,'Surat|Vapi':99,'Surat|Valsad':73,'Surat|Daman':98,'Surat|Thane':242,
'Vadodara|Ahmedabad':124,'Vadodara|Surat':150,'Vadodara|Anand':46,'Vadodara|Bharuch':79,'Vadodara|Halol':44,'Vadodara|Godhra':78,
'Rajkot|Ahmedabad':258,'Rajkot|Jamnagar':90,'Rajkot|Gondal':46,'Rajkot|Morbi':69,'Rajkot|Wankaner':44,'Rajkot|Jasdan':61,'Rajkot|Jetpur':73,'Rajkot|Junagadh':110,
'Jamnagar|Ahmedabad':348,'Jamnagar|Rajkot':90,'Jamnagar|Dwarka':131,'Jamnagar|Morbi':158,'Jamnagar|Khambhaliya':62,'Jamnagar|Gondal':135,
'Bhuj|Ahmedabad':359,'Bhuj|Gandhidham':61,'Bhuj|Kutch':22,'Bhuj|Mundra':54,'Bhuj|Kandla':70,'Bhuj|Mandvi':67,'Bhuj|Morbi':147,
'Bhavnagar|Ahmedabad':241,'Bhavnagar|Alang':49,'Bhavnagar|Sihor':24,'Bhavnagar|Palitana':52,'Bhavnagar|Talaja':57,'Bhavnagar|Botad':77,
'Junagadh|Rajkot':110,'Junagadh|Keshod':39,'Junagadh|Jetpur':37,'Junagadh|Gondal':72,'Junagadh|Somnath':84,'Junagadh|Manavadar':12,'Junagadh|Veraval':78,'Junagadh|Porbandar':99,
'Gandhinagar|Ahmedabad':27,'Gandhinagar|Mehsana':66,'Gandhinagar|Kalol':18,'Gandhinagar|Kadi':39,
'Mehsana|Ahmedabad':79,'Mehsana|Gandhinagar':66,'Mehsana|Patan':46,'Mehsana|Unjha':29,'Mehsana|Visnagar':26,'Mehsana|Vadnagar':42,
'Palanpur|Deesa':32,'Palanpur|Ambaji':54,'Palanpur|Abu':65,'Palanpur|Radhanpur':120,'Palanpur|Patan':57,
'Surendranagar|Ahmedabad':138,'Surendranagar|Wadhwan':6,'Surendranagar|Dhrangadhra':41,'Surendranagar|Morbi':113,'Surendranagar|Limdi':31,
'Anand|Vallabh Vidyanagar':2,'Anand|Nadiad':19,'Anand|Borsad':21,'Anand|Khambhat':51,'Anand|Kheda':39,
'Somnath|Veraval':6,'Somnath|Kodinar':40,'Somnath|Delvada':76,'Somnath|Una':75,'Somnath|Junagadh':84,
'Veraval|Somnath':6,'Veraval|Keshod':53,'Veraval|Kodinar':45,'Veraval|Delvada':81,'Veraval|Una':80,
'Delvada|Una':7,'Una|Delvada':7,'Una|Kodinar':41,'Una|Somnath':75,'Una|Veraval':80,
'Dwarka|Okha':33,'Okha|Dwarka':33,'Dwarka|Jamnagar':131,'Dwarka|Khambhaliya':80,'Dwarka|Porbandar':109,
'Nadiad|Kathlal':12,'Nadiad|Anand':19,'Nadiad|Kheda':24,'Nadiad|Dakor':36,'Nadiad|Vallabh Vidyanagar':20,
'Kathlal|Anand':12,'Kathlal|Vallabh Vidyanagar':14,'Vallabh Vidyanagar|Anand':2,
'Wadhwan|Surendranagar':6,'Wadhwan|Limdi':24,'Morbi|Wankaner':30,'Wankaner|Morbi':30,'Wankaner|Rajkot':44,
}

function calcFare(km, perKm, minFare, minKm = 100) {
  const billable = Math.max(km, minKm)
  return Math.ceil(Math.max(billable * perKm, minFare) / 100) * 100
}

async function main() {
  console.log('Loading data...')
  const cities = await prisma.city.findMany({ where: { isActive: true } })
  const vehicles = await prisma.vehicle.findMany({ where: { isActive: true }, orderBy: { displayOrder: 'asc' } })
  const routes = await prisma.route.findMany({
    include: {
      originCity: { select: { name: true } },
      destinationCity: { select: { name: true } },
    }
  })

  console.log(`Routes: ${routes.length}, Vehicles: ${vehicles.length}`)

  let updated = 0
  let pricesUpdated = 0

  // Build lookup for distances
  const getKm = (origin, dest) => {
    const key1 = `${origin}|${dest}`
    const key2 = `${dest}|${origin}`
    return DISTANCES[key1] || DISTANCES[key2] || null
  }

  // Also handle "Mumbai Airport" vs "Mumbai Airport" city name matching
  const normalise = (name) => name.replace(' Airport', ' Airport').replace(' Central', ' Central')

  console.log('Updating distances and recalculating fares...')

  const BATCH = 100
  for (let i = 0; i < routes.length; i += BATCH) {
    const batch = routes.slice(i, i + BATCH)
    for (const route of batch) {
      const oName = route.originCity.name
      const dName = route.destinationCity.name
      const verifiedKm = getKm(oName, dName)

      if (verifiedKm && verifiedKm > 0) {
        const km = Math.round(verifiedKm) // round decimal like 32.9 -> 33
        const hrs = Math.round((km / 50) * 10) / 10

        // Update route distance
        await prisma.route.update({
          where: { id: route.id },
          data: { distanceKm: km, estimatedHours: hrs }
        })

        // Recalculate prices for each vehicle
        for (const v of vehicles) {
          const ow = calcFare(km, Number(v.perKmRate), Number(v.minimumFare), v.minimumBillableKm ? Number(v.minimumBillableKm) : 100)
          const rt = Math.ceil(ow * Number(v.roundTripRateMultiplier) / 100) * 100
          await prisma.routePrice.upsert({
            where: { routeId_vehicleId: { routeId: route.id, vehicleId: v.id } },
            update: { oneWayFare: ow, roundTrip: rt, isActive: true },
            create: { routeId: route.id, vehicleId: v.id, oneWayFare: ow, roundTrip: rt, isActive: true }
          })
          pricesUpdated++
        }
        updated++
      }
    }

    if ((i + BATCH) % 1000 === 0 || i + BATCH >= routes.length) {
      process.stdout.write(`\r  Progress: ${Math.min(i + BATCH, routes.length)}/${routes.length} routes`)
    }
  }

  console.log(`\n\n✅ Done!`)
  console.log(`   Routes with verified distances updated: ${updated}`)
  console.log(`   Price entries updated: ${pricesUpdated}`)
  console.log(`\nVehicle rates used:`)
  vehicles.forEach(v => console.log(`  ${v.name}: ₹${Number(v.perKmRate)}/km, min ₹${Number(v.minimumFare)}`))
}

main()
  .catch(e => { console.error('\nError:', e.message); process.exit(1) })
  .finally(() => prisma.$disconnect())
