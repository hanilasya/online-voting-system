let candidates = JSON.parse(localStorage.getItem("votes")) || [
  {
    id: 1,
    name: "Narendra Modi",
    party: "BJP",
    photo: "https://globalwiki.org/images/3/3e/Narendra-Modi.jpeg",
    symbol: "🪷",
    votes: 0
  },
  {
    id: 2,
    name: "Rahul Gandhi",
    party: "Congress",
    photo: "https://bsmedia.business-standard.com/_media/bs/img/article/2024-04/09/full/1712635252-1054.jpg",
    symbol: "✋",
    votes: 0
  },
  {
    id: 3,
    name: "Arvind Kejriwal",
    party: "AAP",
    photo: "https://images.indianexpress.com/2026/04/Kejriwal-nwq_20260316000155_20260405211929_20260420041333.jpg",
    symbol: "🧹",
    votes: 0
  }
];