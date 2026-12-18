// Serwer pośredniczący (TURN) dla połączeń telefon <-> ekran gry.
//
// W tym samym Wi-Fi telefony łączą się z ekranem gry bezpośrednio. Sieci komórkowe
// zwykle na to nie pozwalają (CGNAT) — wtedy dane muszą iść przez pośrednika.
// Darmowy pośrednik: metered.ca (konto bez karty). Po założeniu konta wpisz tu
// nazwę aplikacji (ta część adresu przed .metered.live) i klucz API z panelu.
// Ten klucz jest przeznaczony do użycia na stronie — może być publiczny.
const TURN_APP = "zgadnij-melodie";
const TURN_KEY = "e4da076e7d82605c76c99e70d936e8e19a99";   // klucz API z panelu metered.ca (tylko do tej jednej usługi)

// Lista serwerów dla WebRTC: zawsze STUN Google (sprawdza własny adres w internecie),
// plus pośrednicy z metered.ca, jeśli są skonfigurowani i odpowiadają.
async function getIceServers() {
  const list = [{ urls: "stun:stun.l.google.com:19302" }];
  if (!TURN_APP || !TURN_KEY) return list;
  try {
    const r = await fetch(`https://${TURN_APP}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(TURN_KEY)}`);
    if (r.ok) {
      const servers = await r.json();
      if (Array.isArray(servers)) return list.concat(servers);
    }
  } catch (_) {}
  return list;
}
