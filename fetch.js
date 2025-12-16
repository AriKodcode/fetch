// async function getFact() {
//   const res = await fetch('https://catfact.ninja/fact');
//   const data = await res.json();
//   console.log(data.fact);
// }

// getFact();
//1
// async function getJock() {
//   try {
//     const res = await fetch(
//       'https://official-joke-api.appspot.com/random_joke'
//     );
//     if (!res.ok) {
//       throw new Error(`Response status: ${res.status}`);
//     }
//     const jock = await res.json();
//     console.log(jock);
//   } catch (error) {
//     console.error(error.message);
//   }
// }
// getJock();
//2
// async function allCaps() {
//   try {
//     const res = await fetch(
//       'https://official-joke-api.appspot.com/random_joke'
//     );
//     if (!res.ok) {
//       throw new Error(`Response status: ${res.status}`);
//     }
//     const jock = await res.json();
//     jock.type = jock.type.toUpperCase();
//     console.log(jock);
//   } catch (error) {
//     console.error(error.message);
//   }
// }
// allCaps();
//3
// async function lengthJock() {
//   try {
//     const res = await fetch(
//       'https://official-joke-api.appspot.com/random_joke'
//     );
//     if (!res.ok) {
//       throw new Error(`Response status: ${res.status}`);
//     }
//     const jock = await res.json();
//     const setupLen = jock.setup.length;
//     const punchline = jock.punchline.length;
//     console.log(`setupLen len: ${setupLen}
//       punchline len: ${punchline}  `);
//   } catch (error) {
//     console.error(error.message);
//   }
// }
// lengthJock();
//4
async function questionCheck() {
  try {
    const res = await fetch(
      'https://official-joke-api.appspot.com/random_joke'
    );
    if (!res.ok) {
      throw new Error(`Response status: ${res.status}`);
    }
    const jock = await res.json();
    if (jock.punchline.endsWith('?')) {
      console.log('Punchline contains a question');
    } else {
      console.log('No question');
    }
  } catch (error) {
    console.error(error.message);
  }
}
questionCheck();
