const form = document.getElementById('schoolForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const schoolName = form.schoolName.value;
  const address = form.address.value;
  const city = form.city.value;
  const description = form.description.value;
  const logoFile = form.logo.files[0];
  const licenseFile = form.license.files[0];

  // Upload files
  const logoRef = storage.ref('logos/' + logoFile.name);
  await logoRef.put(logoFile);
  const logoURL = await logoRef.getDownloadURL();

  const licenseRef = storage.ref('licenses/' + licenseFile.name);
  await licenseRef.put(licenseFile);
  const licenseURL = await licenseRef.getDownloadURL();

  // Save to Firestore
  await db.collection('schools').add({
    schoolName,
    address,
    city,
    description,
    logoURL,
    licenseURL,
    status: 'pending', // pending until admin approves
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });

  alert('School registration submitted! Waiting for admin approval.');
  form.reset();
});
