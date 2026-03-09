export const firebaseAuth = {
  "fbase_key": "firebase:authUser:AIzaSyAzeWXtT3zd-NNNxNBBFPYJ99ACegYZrA0:[DEFAULT]",
  "value": {
    "uid": "MHQCkSFbSvUBxnnjRekJTTKuD8F3",
    "email": "ten-year-old.surfeit@chuan.info",
    "emailVerified": true,
    "isAnonymous": false,
    "providerData": [
      {
        "providerId": "password",
        "uid": "ten-year-old.surfeit@chuan.info",
        "displayName": null,
        "email": "ten-year-old.surfeit@chuan.info",
        "phoneNumber": null,
        "photoURL": null
      }
    ],
    "stsTokenManager": {
      "refreshToken": "AMf-vBzPp9US-7BuJ36yeqt89t7BhxfXq4useOtGcH0Eq6BNGfWEjQt7xpVKBn7Do21jcEAS8cD2KmD0BhT9jOibI41TIb0fhR5PeaNJAswDosbsAUD6cv5Chih47iuvVczQFKmyCGkdMRGm-jc1f_8_cs-TfwO_wGNPGYSnvhXafhRayp5VM3-cTAvsaL4oz40iXj-_HalhiMBI0IDqVVlMxO_7vr2g0_kM0v7ddJbYwMHeVvpgqt9ySqP2nfjpzU1S8XA18G3m",
      "accessToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjJhYWM0MWY3NTA4OGZlOGUwOWEwN2Q0NDRjZmQ2YjhjZTQ4MTJhMzEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcGxhbm5pbmctd2l0aC1haS03MjhjOSIsImF1ZCI6InBsYW5uaW5nLXdpdGgtYWktNzI4YzkiLCJhdXRoX3RpbWUiOjE3NzI2OTQ1MTYsInVzZXJfaWQiOiJNSFFDa1NGYlN2VUJ4bm5qUmVrSlRUS3VEOEYzIiwic3ViIjoiTUhRQ2tTRmJTdlVCeG5ualJla0pUVEt1RDhGMyIsImlhdCI6MTc3Mjc2NTAyNCwiZXhwIjoxNzcyNzY4NjI0LCJlbWFpbCI6InRlbi15ZWFyLW9sZC5zdXJmZWl0QGNodWFuLmluZm8iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJlbWFpbCI6WyJ0ZW4teWVhci1vbGQuc3VyZmVpdEBjaHVhbi5pbmZvIl19LCJzaWduX2luX3Byb3ZpZGVyIjoicGFzc3dvcmQifX0.1y9VGrASzbD0PA5gplBrrKhaqJai2kCaxnzNjx7Kc4YzAZGnmz2ollGRG9rVGlWcSTNDePmqwwtSe3cMn9XEFrY23POzu67MimHyutKk-ej88ZIEaN83xoLtK0fw748jM4ZtjjPpMto9a4hYKv5mf3vV0w9XxBrYAKlY63EGf9yHWJ1uhBGief0fVeJ7cFfXZm1aWfFYPXgZaacMMuzv07UMoYonxjF5DqYpjlfZ8AW2L0OddyEgXqX9b2ffzScMau6pJju1443uITr__bnriUOvCWQeVdqEN6t1FSDWDY9MIm9KZDR_4qwo4qKY8NLXb5l6L4a4n1ndB_YaHAJAdQ",
      "expirationTime": 1772768624831
    },
    "createdAt": "1772693839480",
    "lastLoginAt": "1772694516522",
    "apiKey": "AIzaSyAzeWXtT3zd-NNNxNBBFPYJ99ACegYZrA0",
    "appName": "[DEFAULT]"
  }
}

export async function addAuth() {

  const request = indexedDB.open('firebaseLocalStorageDb', 1); // 版本号需正确
  let db;

  request.onsuccess = (event: any) => {
    db = event.target.result;
    console.log('✅ 数据库连接成功', db);

    const transaction = db.transaction(['firebaseLocalStorage'], 'readwrite');
    const store = transaction.objectStore('firebaseLocalStorage');

    const getData = store.get('firebase:authUser:AIzaSyAzeWXtT3zd-NNNxNBBFPYJ99ACegYZrA0:[DEFAULT]')

    getData.onsuccess = (e: any) => {
      console.log('✅ 查询结果:', e.target.result);

      if (!e.target.result) {
        const getRequest = store.put(firebaseAuth)

        getRequest.onsuccess = (e: any) => {
          console.log('✅ 查询结果:', e.target.result);
        };
      }
    };

  };

  request.onerror = (event: any) => {
    console.error('❌ 数据库连接失败', event?.target?.error);
  };

}
