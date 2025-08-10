<script>
function showFeature(title, description) {
  document.getElementById("featureTitle").textContent = title;
  document.getElementById("featureDescription").textContent = description;
  document.getElementById("featureModal").style.display = "block";
}

function closeFeature() {
  document.getElementById("featureModal").style.display = "none";
}

// Close modal if user clicks outside of it
window.onclick = function(event) {
  let modal = document.getElementById("featureModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
</script>
