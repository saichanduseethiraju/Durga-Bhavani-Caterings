export interface MenuItem {
  name: string;
  desc: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  subcategories: {
    name: string;
    items: MenuItem[];
  }[];
}

export const menuData: MenuCategory[] = [
  {
    id: "rice",
    label: "Rice Varieties",
    subcategories: [
      {
        name: "Traditional Rice",
        items: [
          { name: "Pulihora", desc: "Tangy tamarind rice with peanuts and spices" },
          { name: "Tomato Bath", desc: "Flavorful tomato-spiced rice" },
          { name: "Curd Rice", desc: "Cool yogurt rice with tempering" },
          { name: "Lemon Rice", desc: "Zesty lemon-flavored rice with cashews" },
          { name: "Coconut Rice", desc: "Aromatic rice with fresh coconut and curry leaves" },
          { name: "Daddojanam", desc: "Curd rice with pomegranate and grapes" },
          { name: "Nimmakaya Pulihora", desc: "Lemon-infused rice with green chillies" },
          { name: "Peanut Rice", desc: "Rice with roasted peanuts and spices" },
          { name: "Sesame Rice", desc: "Nuvvula annam with roasted sesame powder" },
          { name: "Mango Rice", desc: "Raw mango rice with tangy flavor" },
          { name: "Tamarind Rice", desc: "Traditional chintapandu pulihora" },
          { name: "Ghee Rice", desc: "Fragrant basmati with pure ghee and dry fruits" },
        ],
      },
      {
        name: "Biryani & Pulao",
        items: [
          { name: "Veg Biryani", desc: "Fragrant basmati rice with spiced vegetables" },
          { name: "Paneer Biryani", desc: "Layered biryani with marinated paneer" },
          { name: "Mushroom Biryani", desc: "Aromatic biryani with button mushrooms" },
          { name: "Veg Pulao", desc: "Mild spiced rice with mixed vegetables" },
          { name: "Kashmiri Pulao", desc: "Sweet pulao with dry fruits and saffron" },
          { name: "Jeera Rice", desc: "Cumin-tempered basmati rice" },
          { name: "Peas Pulao", desc: "Fragrant rice with green peas" },
          { name: "Corn Pulao", desc: "Sweet corn flavored rice" },
        ],
      },
    ],
  },
  {
    id: "curries",
    label: "Curries & Gravies",
    subcategories: [
      {
        name: "Paneer Dishes",
        items: [
          { name: "Paneer Butter Masala", desc: "Rich creamy tomato-based curry" },
          { name: "Palak Paneer", desc: "Cottage cheese in spinach gravy" },
          { name: "Paneer Tikka Masala", desc: "Grilled paneer in spiced gravy" },
          { name: "Kadai Paneer", desc: "Paneer with bell peppers in kadai masala" },
          { name: "Shahi Paneer", desc: "Royal cashew and cream based curry" },
          { name: "Paneer Do Pyaza", desc: "Paneer with double onion gravy" },
          { name: "Paneer Kolhapuri", desc: "Spicy Kolhapuri-style paneer" },
          { name: "Paneer Lababdar", desc: "Rich tomato-cashew gravy with paneer" },
          { name: "Methi Paneer", desc: "Fenugreek-flavored paneer curry" },
          { name: "Paneer Bhurji", desc: "Scrambled paneer with onions and spices" },
        ],
      },
      {
        name: "Vegetable Curries",
        items: [
          { name: "Gutti Vankaya Kura", desc: "Stuffed brinjal in peanut-sesame masala" },
          { name: "Aloo Gobi", desc: "Classic potato and cauliflower curry" },
          { name: "Bendakaya Fry", desc: "Crispy okra stir fry with spices" },
          { name: "Dondakaya Fry", desc: "Ivy gourd stir fry" },
          { name: "Beerakaya Curry", desc: "Ridge gourd curry with peanuts" },
          { name: "Chikkudukaya Kura", desc: "Broad beans curry" },
          { name: "Potlakaya Curry", desc: "Snake gourd curry" },
          { name: "Sorakaya Curry", desc: "Bottle gourd curry" },
          { name: "Dappalam", desc: "Mixed vegetable stew" },
          { name: "Mixed Veg Curry", desc: "Seasonal vegetables in spiced gravy" },
          { name: "Mushroom Masala", desc: "Mushrooms in onion-tomato gravy" },
          { name: "Baby Corn Masala", desc: "Baby corn in rich masala" },
          { name: "Capsicum Curry", desc: "Bell pepper curry with peanuts" },
          { name: "Cabbage Curry", desc: "Cabbage with mustard and curry leaves" },
          { name: "Beans Fry", desc: "French beans with coconut" },
          { name: "Carrot Beans Poriyal", desc: "South Indian dry vegetable stir fry" },
        ],
      },
      {
        name: "Special Gravies",
        items: [
          { name: "Malai Kofta", desc: "Fried veggie balls in rich cream sauce" },
          { name: "Navratan Korma", desc: "Nine gems mixed vegetable korma" },
          { name: "Veg Kolhapuri", desc: "Spicy mixed veg Kolhapuri style" },
          { name: "Dum Aloo", desc: "Baby potatoes in rich spiced gravy" },
          { name: "Aloo Matar", desc: "Potatoes and peas in tomato gravy" },
          { name: "Bagara Baingan", desc: "Hyderabadi spicy brinjal curry" },
          { name: "Mirchi Ka Salan", desc: "Green chillies in peanut-sesame gravy" },
          { name: "Veg Makhanwala", desc: "Mixed vegetables in butter sauce" },
          { name: "Kaju Curry", desc: "Cashew nuts in creamy gravy" },
          { name: "Veg Jalfrezi", desc: "Mixed vegetables in spicy sauce" },
        ],
      },
    ],
  },
  {
    id: "dal",
    label: "Dal & Sambar",
    subcategories: [
      {
        name: "Dal Varieties",
        items: [
          { name: "Dal Makhani", desc: "Slow-cooked black lentils in buttery gravy" },
          { name: "Dal Tadka", desc: "Yellow lentils with garlic tempering" },
          { name: "Dal Fry", desc: "Mixed lentils with onion-tomato masala" },
          { name: "Pappu Charu", desc: "Andhra-style dal with tangy rasam" },
          { name: "Tomato Dal", desc: "Lentils with tangy tomato flavor" },
          { name: "Palakura Pappu", desc: "Spinach dal" },
          { name: "Dosakaya Pappu", desc: "Yellow cucumber dal" },
          { name: "Chana Dal", desc: "Bengal gram dal with spices" },
          { name: "Mudda Pappu", desc: "Plain toor dal with ghee" },
          { name: "Pesara Pappu", desc: "Green gram dal" },
        ],
      },
      {
        name: "Sambar & Rasam",
        items: [
          { name: "Traditional Sambar", desc: "Mixed vegetable sambar" },
          { name: "Drumstick Sambar", desc: "Sambar with tender drumsticks" },
          { name: "Onion Sambar", desc: "Small onion sambar" },
          { name: "Tomato Rasam", desc: "Tangy tomato rasam" },
          { name: "Pepper Rasam", desc: "Spicy pepper rasam" },
          { name: "Lemon Rasam", desc: "Refreshing lemon rasam" },
          { name: "Pineapple Rasam", desc: "Sweet and tangy pineapple rasam" },
          { name: "Garlic Rasam", desc: "Pungent garlic-flavored rasam" },
        ],
      },
    ],
  },
  {
    id: "starters",
    label: "Starters & Snacks",
    subcategories: [
      {
        name: "Fried Snacks",
        items: [
          { name: "Mirchi Bajji", desc: "Stuffed chillies in gram flour batter" },
          { name: "Punugulu", desc: "Crispy fried rice batter dumplings" },
          { name: "Onion Pakoda", desc: "Crispy onion fritters" },
          { name: "Aloo Bonda", desc: "Spiced potato balls in gram flour" },
          { name: "Vada", desc: "Crispy urad dal fritters" },
          { name: "Bread Pakoda", desc: "Stuffed bread fritters" },
          { name: "Corn Pakoda", desc: "Crispy corn fritters" },
          { name: "Paneer Pakoda", desc: "Cottage cheese fritters" },
          { name: "Chilli Bajji", desc: "Banana pepper fritters" },
          { name: "Sabudana Vada", desc: "Crispy sago patties" },
        ],
      },
      {
        name: "Chaats",
        items: [
          { name: "Aloo Tikki Chaat", desc: "Crispy potato patties with chutneys" },
          { name: "Pani Puri", desc: "Crispy puris with spiced water" },
          { name: "Dahi Puri", desc: "Puris filled with yogurt topping" },
          { name: "Sev Puri", desc: "Flat puris with chutneys and sev" },
          { name: "Bhel Puri", desc: "Puffed rice mix with chutneys" },
          { name: "Papdi Chaat", desc: "Crispy wafers with yogurt and chutney" },
          { name: "Samosa Chaat", desc: "Crushed samosa with toppings" },
          { name: "Kachori Chaat", desc: "Stuffed kachori with chutneys" },
        ],
      },
      {
        name: "Kebabs & Tikka",
        items: [
          { name: "Paneer Tikka", desc: "Marinated cottage cheese grilled to perfection" },
          { name: "Hara Bhara Kebab", desc: "Spinach and green pea patties" },
          { name: "Veg Seekh Kebab", desc: "Mixed vegetable kebabs on skewer" },
          { name: "Mushroom Tikka", desc: "Grilled marinated mushrooms" },
          { name: "Baby Corn Tikka", desc: "Grilled spiced baby corn" },
          { name: "Veg Spring Rolls", desc: "Crispy rolls with vegetable filling" },
          { name: "Corn Cheese Balls", desc: "Crispy corn and cheese fritters" },
          { name: "Stuffed Mushrooms", desc: "Mushrooms stuffed with paneer filling" },
        ],
      },
    ],
  },
  {
    id: "bread",
    label: "Rotis & Bread",
    subcategories: [
      {
        name: "Indian Breads",
        items: [
          { name: "Chapati", desc: "Whole wheat flatbread" },
          { name: "Poori", desc: "Deep-fried puffed bread" },
          { name: "Naan", desc: "Tandoor-baked leavened bread" },
          { name: "Butter Naan", desc: "Naan brushed with butter" },
          { name: "Garlic Naan", desc: "Naan topped with garlic" },
          { name: "Kulcha", desc: "Stuffed baked bread" },
          { name: "Paratha", desc: "Layered whole wheat bread" },
          { name: "Aloo Paratha", desc: "Potato-stuffed paratha" },
          { name: "Paneer Paratha", desc: "Cottage cheese-stuffed paratha" },
          { name: "Rumali Roti", desc: "Paper-thin soft bread" },
          { name: "Missi Roti", desc: "Gram flour mixed roti" },
          { name: "Bhatura", desc: "Fluffy deep-fried bread" },
        ],
      },
      {
        name: "Dosa & Idli",
        items: [
          { name: "Plain Dosa", desc: "Crispy rice and lentil crepe" },
          { name: "Masala Dosa", desc: "Dosa with spiced potato filling" },
          { name: "Onion Dosa", desc: "Dosa topped with onions" },
          { name: "Rava Dosa", desc: "Crispy semolina crepe" },
          { name: "Mysore Masala Dosa", desc: "Dosa with red chutney and filling" },
          { name: "Set Dosa", desc: "Soft spongy mini dosas" },
          { name: "Pesarattu", desc: "Green gram dosa" },
          { name: "Idli", desc: "Steamed rice and lentil cakes" },
          { name: "Mini Idli", desc: "Small idlis with sambar" },
          { name: "Rava Idli", desc: "Semolina steamed cakes" },
          { name: "Uttapam", desc: "Thick rice pancake with toppings" },
          { name: "Appam", desc: "Bowl-shaped rice pancake" },
        ],
      },
    ],
  },
  {
    id: "sweets",
    label: "Sweets & Desserts",
    subcategories: [
      {
        name: "Traditional Sweets",
        items: [
          { name: "Gulab Jamun", desc: "Deep-fried milk dumplings in rose syrup" },
          { name: "Rasmalai", desc: "Soft paneer patties in cardamom milk" },
          { name: "Rasgulla", desc: "Spongy milk balls in sugar syrup" },
          { name: "Boondi Laddu", desc: "Sweet gram flour balls with cardamom" },
          { name: "Motichur Laddu", desc: "Fine boondi laddus" },
          { name: "Besan Laddu", desc: "Gram flour and ghee laddus" },
          { name: "Jalebi", desc: "Crispy spiral-shaped sweet in syrup" },
          { name: "Kaju Katli", desc: "Cashew nut fudge" },
          { name: "Mysore Pak", desc: "Rich gram flour and ghee sweet" },
          { name: "Pootharekulu", desc: "Andhra paper-thin sweet" },
          { name: "Badusha", desc: "Flaky deep-fried sweet" },
          { name: "Ariselu", desc: "Rice flour and jaggery sweet" },
          { name: "Pala Kova", desc: "Milk-based sweet" },
          { name: "Bobbatlu / Puran Poli", desc: "Sweet stuffed flatbread" },
        ],
      },
      {
        name: "Payasam & Desserts",
        items: [
          { name: "Semiya Payasam", desc: "Vermicelli milk pudding" },
          { name: "Rice Kheer", desc: "Creamy rice pudding" },
          { name: "Badam Kheer", desc: "Almond milk dessert" },
          { name: "Rava Kesari", desc: "Semolina sweet with saffron" },
          { name: "Carrot Halwa", desc: "Grated carrot dessert with nuts" },
          { name: "Moong Dal Halwa", desc: "Green gram sweet dessert" },
          { name: "Double Ka Meetha", desc: "Hyderabadi bread pudding" },
          { name: "Qubani Ka Meetha", desc: "Apricot dessert with cream" },
          { name: "Fruit Custard", desc: "Creamy custard with fresh fruits" },
          { name: "Ice Cream", desc: "Assorted flavors" },
        ],
      },
    ],
  },
  {
    id: "pickles",
    label: "Pickles & Sides",
    subcategories: [
      {
        name: "Pickles & Chutneys",
        items: [
          { name: "Avakaya", desc: "Spicy mango pickle" },
          { name: "Gongura Pachadi", desc: "Sorrel leaves chutney" },
          { name: "Tomato Pachadi", desc: "Tomato chutney" },
          { name: "Coconut Chutney", desc: "Fresh coconut chutney" },
          { name: "Peanut Chutney", desc: "Roasted peanut chutney" },
          { name: "Allam Pachadi", desc: "Ginger chutney" },
          { name: "Pudhina Chutney", desc: "Fresh mint chutney" },
          { name: "Dosakaya Pachadi", desc: "Yellow cucumber pickle" },
          { name: "Kakarakaya Pachadi", desc: "Bitter gourd pickle" },
          { name: "Mixed Vegetable Pickle", desc: "Assorted vegetable pickle" },
        ],
      },
      {
        name: "Accompaniments",
        items: [
          { name: "Perugu / Curd", desc: "Fresh thick yogurt" },
          { name: "Raita", desc: "Yogurt with vegetables" },
          { name: "Boondi Raita", desc: "Yogurt with crispy boondi" },
          { name: "Onion Raita", desc: "Yogurt with onion and spices" },
          { name: "Papad / Appalam", desc: "Crispy lentil wafers" },
          { name: "Masala Papad", desc: "Topped papad with onions" },
          { name: "Vadiyalu", desc: "Sun-dried spiced crackers" },
          { name: "Neyyi / Ghee", desc: "Pure clarified butter" },
        ],
      },
    ],
  },
  {
    id: "beverages",
    label: "Beverages",
    subcategories: [
      {
        name: "Hot Drinks",
        items: [
          { name: "Masala Chai", desc: "Spiced Indian tea" },
          { name: "Filter Coffee", desc: "Traditional South Indian filter coffee" },
          { name: "Badam Milk", desc: "Warm almond milk with saffron" },
          { name: "Turmeric Milk", desc: "Golden milk with turmeric" },
          { name: "Ginger Tea", desc: "Fresh ginger-infused tea" },
          { name: "Cardamom Tea", desc: "Elaichi-flavored tea" },
        ],
      },
      {
        name: "Cold Drinks",
        items: [
          { name: "Mango Lassi", desc: "Creamy yogurt smoothie with mango" },
          { name: "Sweet Lassi", desc: "Sweetened yogurt drink" },
          { name: "Buttermilk", desc: "Spiced chilled buttermilk" },
          { name: "Panakam", desc: "Jaggery and pepper drink" },
          { name: "Jaljeera", desc: "Cumin-mint flavored drink" },
          { name: "Nimbu Pani", desc: "Fresh lime water" },
          { name: "Rose Milk", desc: "Chilled rose-flavored milk" },
          { name: "Sugarcane Juice", desc: "Fresh pressed sugarcane" },
          { name: "Kokum Sharbat", desc: "Tangy kokum cooler" },
          { name: "Aam Panna", desc: "Raw mango cooler" },
        ],
      },
    ],
  },
];
