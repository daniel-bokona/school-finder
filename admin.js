const schoolList = document.getElementById('schoolList');

db.collection('schools').orderBy('timestamp', 'desc').onSnapshot((snapshot) => {
  schoolList.innerHTML = '';
  snapshot.forEach(doc => {
    const school = doc.data();
    const div = document.createElement('div');
    div.innerHTML = `
      <h3>${school.schoolName} (${school.status})</h3>
      <p>${school.address} - ${school.city}</p>
      <p>${school.description || ''}</p>
      <img src="${school.logoURL}" width="100"><br>
      <a href="${school.licenseURL}" target="_blank">View License</a><br>
      ${school.status === 'pending' ? `
        <button onclick="updateStatus('${doc.id}', 'approved')">Approve</button>
        <button onclick="updateStatus('${doc.id}', 'rejected')">Reject</button>
      ` : ''}
      <hr>
    `;
    schoolList.appendChild(div);
  });
});

function updateStatus(id, status) {
  db.collection('schools').doc(id).update({ status });
}
