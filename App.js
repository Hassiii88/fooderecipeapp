import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// =========================================================================
// STATIC DATA
// =========================================================================

// At least 10 real categories + "My Food" (special category), 12 total
const CATEGORIES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Snacks',
  'Salad',
  'Soup',
  'Vegan',
  'Seafood',
  'Pasta',
  'Drinks',
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const PLACEHOLDER_IMAGE =
  'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&q=60';

// 13 sample (built-in) recipes spread across the categories above
const SAMPLE_RECIPES = [
  {
    id: 's1',
    name: 'Fluffy Pancake Stack',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&q=60',
    prepTime: '20 min',
    servings: 2,
    calories: 350,
    difficulty: 'Easy',
    ingredients: ['2 cups flour', '2 eggs', '1.5 cups milk', '2 tbsp sugar', '1 tsp baking powder', 'Pinch of salt'],
    instructions: ['Mix dry ingredients in a bowl.', 'Whisk in eggs and milk until smooth.', 'Pour batter on a hot greased pan.', 'Flip when bubbles form on top.', 'Serve warm with syrup.'],
    isCustom: false,
  },
  {
    id: 's2',
    name: 'Grilled Chicken Sandwich',
    category: 'Lunch',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=600&q=60',
    prepTime: '25 min',
    servings: 2,
    calories: 480,
    difficulty: 'Easy',
    ingredients: ['2 chicken breasts', '4 bread slices', 'Lettuce', 'Tomato', 'Mayonnaise', 'Salt & pepper'],
    instructions: ['Season chicken and grill until cooked through.', 'Toast the bread slices.', 'Layer lettuce, tomato and chicken.', 'Spread mayonnaise and close the sandwich.'],
    isCustom: false,
  },
  {
    id: 's3',
    name: 'Creamy Butter Chicken',
    category: 'Dinner',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=60',
    prepTime: '45 min',
    servings: 4,
    calories: 620,
    difficulty: 'Medium',
    ingredients: ['500g chicken', '1 cup cream', '2 tbsp butter', '1 cup tomato puree', 'Garam masala', 'Ginger garlic paste'],
    instructions: ['Marinate chicken and grill lightly.', 'Cook tomato puree with butter and spices.', 'Add cream and simmer.', 'Add grilled chicken and cook 10 minutes.', 'Serve hot with naan or rice.'],
    isCustom: false,
  },
  {
    id: 's4',
    name: 'Chocolate Lava Cake',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=60',
    prepTime: '30 min',
    servings: 2,
    calories: 410,
    difficulty: 'Medium',
    ingredients: ['100g dark chocolate', '100g butter', '2 eggs', '50g sugar', '30g flour'],
    instructions: ['Melt chocolate and butter together.', 'Whisk eggs and sugar, fold into chocolate mix.', 'Fold in flour gently.', 'Pour into ramekins and bake 12 minutes at 200°C.', 'Serve immediately while the center is gooey.'],
    isCustom: false,
  },
  {
    id: 's5',
    name: 'Crispy Nachos',
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=600&q=60',
    prepTime: '15 min',
    servings: 3,
    calories: 300,
    difficulty: 'Easy',
    ingredients: ['Tortilla chips', 'Shredded cheese', 'Jalapenos', 'Salsa', 'Sour cream'],
    instructions: ['Spread chips on a tray.', 'Top with cheese and jalapenos.', 'Bake until cheese melts.', 'Serve with salsa and sour cream.'],
    isCustom: false,
  },
  {
    id: 's6',
    name: 'Garden Fresh Salad',
    category: 'Salad',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=60',
    prepTime: '10 min',
    servings: 2,
    calories: 180,
    difficulty: 'Easy',
    ingredients: ['Lettuce', 'Cucumber', 'Cherry tomatoes', 'Olive oil', 'Lemon juice', 'Feta cheese'],
    instructions: ['Chop all vegetables.', 'Toss together in a bowl.', 'Drizzle olive oil and lemon juice.', 'Top with crumbled feta.'],
    isCustom: false,
  },
  {
    id: 's7',
    name: 'Classic Chicken Soup',
    category: 'Soup',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=60',
    prepTime: '40 min',
    servings: 4,
    calories: 220,
    difficulty: 'Easy',
    ingredients: ['Chicken pieces', 'Carrots', 'Celery', 'Onion', 'Chicken stock', 'Black pepper'],
    instructions: ['Sauté onion, carrot and celery.', 'Add chicken and stock.', 'Simmer for 30 minutes.', 'Season and serve hot.'],
    isCustom: false,
  },
  {
    id: 's8',
    name: 'Vegan Buddha Bowl',
    category: 'Vegan',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=60',
    prepTime: '25 min',
    servings: 2,
    calories: 340,
    difficulty: 'Easy',
    ingredients: ['Quinoa', 'Chickpeas', 'Sweet potato', 'Spinach', 'Tahini dressing'],
    instructions: ['Cook quinoa and roast sweet potato.', 'Arrange all ingredients in a bowl.', 'Drizzle tahini dressing on top.'],
    isCustom: false,
  },
  {
    id: 's9',
    name: 'Grilled Salmon',
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=60',
    prepTime: '25 min',
    servings: 2,
    calories: 390,
    difficulty: 'Medium',
    ingredients: ['2 salmon fillets', 'Olive oil', 'Lemon', 'Garlic', 'Herbs'],
    instructions: ['Marinate salmon with oil, garlic and herbs.', 'Grill 4-5 minutes each side.', 'Squeeze lemon on top before serving.'],
    isCustom: false,
  },
  {
    id: 's10',
    name: 'Creamy Alfredo Pasta',
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&q=60',
    prepTime: '30 min',
    servings: 3,
    calories: 560,
    difficulty: 'Medium',
    ingredients: ['Fettuccine pasta', 'Cream', 'Parmesan', 'Butter', 'Garlic'],
    instructions: ['Boil pasta until al dente.', 'Cook garlic in butter, add cream.', 'Stir in parmesan until smooth.', 'Toss pasta in the sauce and serve.'],
    isCustom: false,
  },
  {
    id: 's11',
    name: 'Mango Smoothie',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&q=60',
    prepTime: '5 min',
    servings: 2,
    calories: 150,
    difficulty: 'Easy',
    ingredients: ['2 ripe mangoes', '1 cup yogurt', '0.5 cup milk', 'Honey'],
    instructions: ['Peel and chop mangoes.', 'Blend everything together until smooth.', 'Serve chilled.'],
    isCustom: false,
  },
  {
    id: 's12',
    name: 'Beef Steak Dinner',
    category: 'Dinner',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&q=60',
    prepTime: '35 min',
    servings: 2,
    calories: 700,
    difficulty: 'Hard',
    ingredients: ['2 beef steaks', 'Butter', 'Garlic', 'Rosemary', 'Salt & pepper'],
    instructions: ['Season steak generously.', 'Sear in a hot pan 3-4 min each side.', 'Baste with butter, garlic and rosemary.', 'Rest for 5 minutes before serving.'],
    isCustom: false,
  },
  {
    id: 's13',
    name: 'Berry Yogurt Parfait',
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=60',
    prepTime: '10 min',
    servings: 1,
    calories: 240,
    difficulty: 'Easy',
    ingredients: ['1 cup yogurt', 'Mixed berries', 'Granola', 'Honey'],
    instructions: ['Layer yogurt and granola in a glass.', 'Add berries between layers.', 'Drizzle honey on top and serve.'],
    isCustom: false,
  },
];

// =========================================================================
// CROSS-PLATFORM ALERT HELPERS
// Alert.alert() does not reliably show UI on React Native Web, so we fall
// back to window.alert / window.confirm when running in a browser (Snack
// Web preview). On iOS/Android (Expo Go) the normal Alert.alert is used.
// =========================================================================

function notify(title, message) {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line no-alert
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}

function confirmAction(title, message, onConfirm) {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line no-alert
    if (window.confirm(message ? `${title}\n\n${message}` : title)) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onConfirm },
    ]);
  }
}

// =========================================================================
// SMALL REUSABLE COMPONENTS
// =========================================================================

function BackHeader({ title, onBack }) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <TouchableOpacity style={styles.backBtn} onPress={onBack} testID="back-button">
          <Text style={styles.backBtnText}>{'‹ Back'}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.backBtnPlaceholder} />
      )}
      <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
      <View style={styles.backBtnPlaceholder} />
    </View>
  );
}

function InfoPill({ label, value }) {
  return (
    <View style={styles.infoPill}>
      <Text style={styles.infoPillValue}>{value}</Text>
      <Text style={styles.infoPillLabel}>{label}</Text>
    </View>
  );
}

function RecipeCard({ recipe, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: recipe.image || PLACEHOLDER_IMAGE }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={1}>{recipe.name}</Text>
        <Text style={styles.cardCategory}>{recipe.category}</Text>
      </View>
    </TouchableOpacity>
  );
}

// =========================================================================
// MAIN APP
// =========================================================================

export default function App() {
  // Navigation is a simple stack of screen descriptors — no external library.
  const [stack, setStack] = useState([{ screen: 'feed' }]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [myRecipes, setMyRecipes] = useState([]); // user-added recipes
  const [favoriteIds, setFavoriteIds] = useState([]); // array of recipe ids

  const current = stack[stack.length - 1];
  const allRecipes = [...SAMPLE_RECIPES, ...myRecipes];

  function push(screenObj) {
    setStack((prev) => [...prev, screenObj]);
  }
  function goBack() {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }
  function resetTo(screenObj) {
    setStack([screenObj]);
  }

  function toggleFavorite(id) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  function saveRecipe(recipeData, editId) {
    if (editId) {
      setMyRecipes((prev) =>
        prev.map((r) => (r.id === editId ? { ...r, ...recipeData } : r))
      );
    } else {
      const newRecipe = {
        ...recipeData,
        id: 'my-' + Date.now(),
        isCustom: true,
      };
      setMyRecipes((prev) => [...prev, newRecipe]);
    }
    goBack();
  }

  function deleteRecipe(id) {
    confirmAction('Delete Recipe', 'Are you sure you want to delete this recipe?', () => {
      setMyRecipes((prev) => prev.filter((r) => r.id !== id));
      setFavoriteIds((prev) => prev.filter((f) => f !== id));
      // If we were viewing that recipe's detail, go back to a safe screen
      if (current.screen === 'detail' && current.id === id) {
        goBack();
      }
    });
  }

  // -----------------------------------------------------------------------
  // SCREEN: FEED (root)
  // -----------------------------------------------------------------------
  function FeedScreen() {
    const filtered =
      selectedCategory === 'All'
        ? allRecipes
        : allRecipes.filter((r) => r.category === selectedCategory);

    return (
      <SafeAreaView style={styles.flex}>
        <View style={styles.feedHeader}>
          <Text style={styles.appTitle}>🍳 Foodie</Text>
          <TouchableOpacity
            style={styles.favHeaderBtn}
            onPress={() => push({ screen: 'favorites' })}
          >
            <Text style={styles.favHeaderBtnText}>♥ Favorites</Text>
          </TouchableOpacity>
        </View>

        {/* Horizontal category bar - at least 10 categories + My Food */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryBar}
          contentContainerStyle={{ paddingHorizontal: 12 }}
        >
          <TouchableOpacity
            style={[styles.chip, selectedCategory === 'All' && styles.chipActive]}
            onPress={() => setSelectedCategory('All')}
          >
            <Text style={[styles.chipText, selectedCategory === 'All' && styles.chipTextActive]}>All</Text>
          </TouchableOpacity>

          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}

          {/* Special "My Food" category chip */}
          <TouchableOpacity
            style={[styles.chip, styles.chipMyFood]}
            onPress={() => push({ screen: 'myFood' })}
          >
            <Text style={styles.chipMyFoodText}>👤 My Food</Text>
          </TouchableOpacity>
        </ScrollView>

        <ScrollView style={styles.flex} contentContainerStyle={{ padding: 12, paddingBottom: 40 }}>
          {filtered.length === 0 ? (
            <Text style={styles.emptyText}>No recipes in this category yet.</Text>
          ) : (
            filtered.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={() => push({ screen: 'detail', id: recipe.id })}
              />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------------------------------
  // SCREEN: RECIPE DETAIL
  // -----------------------------------------------------------------------
  function DetailScreen({ id }) {
    const recipe = allRecipes.find((r) => r.id === id);
    if (!recipe) {
      return (
        <SafeAreaView style={styles.flex}>
          <BackHeader title="Recipe" onBack={goBack} />
          <Text style={styles.emptyText}>Recipe not found.</Text>
        </SafeAreaView>
      );
    }
    const isFav = favoriteIds.includes(recipe.id);

    return (
      <SafeAreaView style={styles.flex}>
        <BackHeader title={recipe.name} onBack={goBack} />
        <ScrollView style={styles.flex} contentContainerStyle={{ paddingBottom: 40 }}>
          <View>
            <Image source={{ uri: recipe.image || PLACEHOLDER_IMAGE }} style={styles.detailImage} />
            <TouchableOpacity
              style={styles.heartBtn}
              onPress={() => toggleFavorite(recipe.id)}
              testID="heart-button"
            >
              <Text style={styles.heartIcon}>{isFav ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          </View>

          <View style={{ padding: 16 }}>
            <Text style={styles.detailTitle}>{recipe.name}</Text>
            <Text style={styles.detailCategory}>{recipe.category}</Text>

            <View style={styles.infoRow}>
              <InfoPill label="Prep Time" value={recipe.prepTime} />
              <InfoPill label="Servings" value={String(recipe.servings)} />
              <InfoPill label="Calories" value={String(recipe.calories)} />
              <InfoPill label="Difficulty" value={recipe.difficulty} />
            </View>

            {recipe.isCustom && (
              <View style={styles.editDeleteRow}>
                <TouchableOpacity
                  style={styles.smallActionBtn}
                  onPress={() => push({ screen: 'form', mode: 'edit', id: recipe.id })}
                >
                  <Text style={styles.smallActionBtnText}>✎ Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.smallActionBtn, styles.deleteBtn]}
                  onPress={() => deleteRecipe(recipe.id)}
                >
                  <Text style={[styles.smallActionBtnText, styles.deleteBtnText]}>🗑 Delete</Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.sectionTitle}>Ingredients</Text>
            {recipe.ingredients.map((ing, idx) => (
              <Text key={idx} style={styles.listItem}>• {ing}</Text>
            ))}

            <Text style={styles.sectionTitle}>Instructions</Text>
            {recipe.instructions.map((step, idx) => (
              <Text key={idx} style={styles.listItem}>{idx + 1}. {step}</Text>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------------------------------
  // SCREEN: FAVORITES
  // -----------------------------------------------------------------------
  function FavoritesScreen() {
    const favRecipes = allRecipes.filter((r) => favoriteIds.includes(r.id));
    return (
      <SafeAreaView style={styles.flex}>
        <BackHeader title="Favorites" onBack={goBack} />
        <ScrollView style={styles.flex} contentContainerStyle={{ padding: 12, paddingBottom: 40 }}>
          {favRecipes.length === 0 ? (
            <Text style={styles.emptyText}>You haven't favorited any recipes yet. Tap the ♥ on a recipe to add it here.</Text>
          ) : (
            favRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onPress={() => push({ screen: 'detail', id: recipe.id })}
              />
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------------------------------
  // SCREEN: MY FOOD / MY RECIPES
  // -----------------------------------------------------------------------
  function MyFoodScreen() {
    return (
      <SafeAreaView style={styles.flex}>
        <BackHeader title="My Food" onBack={goBack} />
        <ScrollView style={styles.flex} contentContainerStyle={{ padding: 12, paddingBottom: 40 }}>
          <TouchableOpacity
            style={styles.addRecipeBtn}
            onPress={() => push({ screen: 'form', mode: 'add' })}
          >
            <Text style={styles.addRecipeBtnText}>+ Add New Recipe</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>My Recipes</Text>

          {myRecipes.length === 0 ? (
            <Text style={styles.emptyText}>You haven't added any recipes yet.</Text>
          ) : (
            myRecipes.map((recipe) => (
              <View key={recipe.id} style={styles.myRecipeRow}>
                <TouchableOpacity
                  style={styles.myRecipeRowMain}
                  onPress={() => push({ screen: 'detail', id: recipe.id })}
                  activeOpacity={0.8}
                >
                  <Image source={{ uri: recipe.image || PLACEHOLDER_IMAGE }} style={styles.myRecipeThumb} />
                  <Text style={styles.myRecipeName} numberOfLines={1}>{recipe.name}</Text>
                </TouchableOpacity>
                <View style={styles.myRecipeActions}>
                  <TouchableOpacity
                    style={styles.smallActionBtn}
                    onPress={() => push({ screen: 'form', mode: 'edit', id: recipe.id })}
                  >
                    <Text style={styles.smallActionBtnText}>✎</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.smallActionBtn, styles.deleteBtn]}
                    onPress={() => deleteRecipe(recipe.id)}
                  >
                    <Text style={[styles.smallActionBtnText, styles.deleteBtnText]}>🗑</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------------------------------
  // SCREEN: ADD / EDIT RECIPE FORM
  // -----------------------------------------------------------------------
  function FormScreen({ mode, id }) {
    const editing = mode === 'edit';
    const existing = editing ? myRecipes.find((r) => r.id === id) : null;

    const [name, setName] = useState(existing ? existing.name : '');
    const [category, setCategory] = useState(existing ? existing.category : CATEGORIES[0]);
    const [image, setImage] = useState(existing ? existing.image : '');
    const [prepTime, setPrepTime] = useState(existing ? existing.prepTime : '');
    const [servings, setServings] = useState(existing ? String(existing.servings) : '');
    const [calories, setCalories] = useState(existing ? String(existing.calories) : '');
    const [difficulty, setDifficulty] = useState(existing ? existing.difficulty : 'Easy');
    const [ingredientsText, setIngredientsText] = useState(
      existing ? existing.ingredients.join('\n') : ''
    );
    const [instructionsText, setInstructionsText] = useState(
      existing ? existing.instructions.join('\n') : ''
    );

    async function pickImage() {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        notify('Permission needed', 'Please allow photo library access to upload an image.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImage(result.assets[0].uri);
      }
    }

    function handleSave() {
      if (!name.trim()) {
        notify('Missing name', 'Please enter a recipe name.');
        return;
      }
      const ingredients = ingredientsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const instructions = instructionsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      if (ingredients.length === 0 || instructions.length === 0) {
        notify('Missing details', 'Please add at least one ingredient and one instruction step.');
        return;
      }
      saveRecipe(
        {
          name: name.trim(),
          category,
          image: image || PLACEHOLDER_IMAGE,
          prepTime: prepTime.trim() || 'N/A',
          servings: Number(servings) || 1,
          calories: Number(calories) || 0,
          difficulty,
          ingredients,
          instructions,
        },
        editing ? id : null
      );
    }

    return (
      <SafeAreaView style={styles.flex}>
        <BackHeader title={editing ? 'Edit Recipe' : 'Add New Recipe'} onBack={goBack} />
        <ScrollView style={styles.flex} contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
          <Text style={styles.formLabel}>Recipe Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Spicy Chicken Karahi"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.formLabel}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.chip, category === cat && styles.chipActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.formLabel}>Image</Text>
          {image ? <Image source={{ uri: image }} style={styles.formImagePreview} /> : null}
          <TouchableOpacity style={styles.pickImageBtn} onPress={pickImage}>
            <Text style={styles.pickImageBtnText}>📷 Choose Image from Gallery</Text>
          </TouchableOpacity>
          <Text style={styles.orText}>or paste an image URL</Text>
          <TextInput
            style={styles.input}
            placeholder="https://example.com/photo.jpg"
            value={image}
            onChangeText={setImage}
            autoCapitalize="none"
          />

          <View style={styles.rowThree}>
            <View style={styles.rowThreeItem}>
              <Text style={styles.formLabel}>Prep Time</Text>
              <TextInput style={styles.input} placeholder="30 min" value={prepTime} onChangeText={setPrepTime} />
            </View>
            <View style={styles.rowThreeItem}>
              <Text style={styles.formLabel}>Servings</Text>
              <TextInput style={styles.input} placeholder="2" keyboardType="numeric" value={servings} onChangeText={setServings} />
            </View>
            <View style={styles.rowThreeItem}>
              <Text style={styles.formLabel}>Calories</Text>
              <TextInput style={styles.input} placeholder="400" keyboardType="numeric" value={calories} onChangeText={setCalories} />
            </View>
          </View>

          <Text style={styles.formLabel}>Difficulty</Text>
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            {DIFFICULTIES.map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.chip, difficulty === d && styles.chipActive]}
                onPress={() => setDifficulty(d)}
              >
                <Text style={[styles.chipText, difficulty === d && styles.chipTextActive]}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.formLabel}>Ingredients (one per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder={'2 cups flour\n1 egg\n1 cup milk'}
            value={ingredientsText}
            onChangeText={setIngredientsText}
            multiline
          />

          <Text style={styles.formLabel}>Instructions (one step per line)</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder={'Mix the dry ingredients\nAdd wet ingredients\nCook on medium heat'}
            value={instructionsText}
            onChangeText={setInstructionsText}
            multiline
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>💾 Save Recipe</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // -----------------------------------------------------------------------
  // ROUTER
  // -----------------------------------------------------------------------
  let content;
  switch (current.screen) {
    case 'detail':
      content = <DetailScreen id={current.id} />;
      break;
    case 'favorites':
      content = <FavoritesScreen />;
      break;
    case 'myFood':
      content = <MyFoodScreen />;
      break;
    case 'form':
      content = <FormScreen mode={current.mode} id={current.id} />;
      break;
    case 'feed':
    default:
      content = <FeedScreen />;
      break;
  }

  return (
    <View style={[styles.flex, Platform.OS === 'web' ? { height: '100vh' } : null]}>
      <StatusBar barStyle="dark-content" />
      {content}
    </View>
  );
}

// =========================================================================
// STYLES
// =========================================================================

const ORANGE = '#FF6B35';
const DARK = '#2D2D2D';
const GRAY = '#8A8A8A';
const LIGHT_BG = '#F7F7F9';
const CARD_BG = '#FFFFFF';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: LIGHT_BG,
    minHeight: 0, // fixes ScrollView collapsing to 0 height on web inside nested flex containers
    ...(Platform.OS === 'web' ? { height: '100%' } : {}),
  },

  // Header used on every non-root screen (functional back button)
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
    backgroundColor: CARD_BG,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDED',
  },
  backBtn: { paddingVertical: 4, paddingRight: 8 },
  backBtnText: { fontSize: 16, color: ORANGE, fontWeight: '600' },
  backBtnPlaceholder: { width: 60 },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 17, fontWeight: '700', color: DARK },

  // Feed header
  feedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 20 : 8,
    paddingBottom: 8,
    backgroundColor: CARD_BG,
  },
  appTitle: { fontSize: 24, fontWeight: '800', color: DARK },
  favHeaderBtn: {
    backgroundColor: '#FFF0EA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  favHeaderBtnText: { color: ORANGE, fontWeight: '700', fontSize: 13 },

  // Category bar
  categoryBar: {
    backgroundColor: CARD_BG,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDED',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 8,
    alignSelf: 'flex-start',
  },
  chipActive: { backgroundColor: ORANGE },
  chipText: { color: DARK, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: '#FFF' },
  chipMyFood: { backgroundColor: '#2D2D2D' },
  chipMyFoodText: { color: '#FFF', fontWeight: '700', fontSize: 13 },

  // Recipe card (feed / favorites)
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  cardImage: { width: '100%', height: 160, backgroundColor: '#EEE' },
  cardBody: { padding: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: DARK },
  cardCategory: { fontSize: 12, color: GRAY, marginTop: 2 },

  emptyText: { textAlign: 'center', color: GRAY, marginTop: 30, fontSize: 14, paddingHorizontal: 20 },

  // Detail screen
  detailImage: { width: '100%', height: 240, backgroundColor: '#EEE' },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: { fontSize: 20 },
  detailTitle: { fontSize: 22, fontWeight: '800', color: DARK },
  detailCategory: { fontSize: 13, color: ORANGE, fontWeight: '600', marginTop: 4, marginBottom: 14 },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  infoPill: {
    flex: 1,
    backgroundColor: CARD_BG,
    borderRadius: 12,
    paddingVertical: 10,
    marginRight: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EDEDED',
  },
  infoPillValue: { fontSize: 14, fontWeight: '700', color: DARK },
  infoPillLabel: { fontSize: 10, color: GRAY, marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: '700', color: DARK, marginTop: 16, marginBottom: 8 },
  listItem: { fontSize: 14, color: DARK, marginBottom: 6, lineHeight: 20 },

  editDeleteRow: { flexDirection: 'row', marginBottom: 4 },
  smallActionBtn: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 8,
  },
  smallActionBtnText: { fontWeight: '600', color: DARK, fontSize: 13 },
  deleteBtn: { backgroundColor: '#FFE7E7' },
  deleteBtnText: { color: '#D9534F' },

  // My Food screen
  addRecipeBtn: {
    backgroundColor: ORANGE,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 18,
  },
  addRecipeBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  myRecipeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  myRecipeRowMain: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  myRecipeThumb: { width: 48, height: 48, borderRadius: 8, backgroundColor: '#EEE', marginRight: 10 },
  myRecipeName: { fontSize: 14, fontWeight: '600', color: DARK, flexShrink: 1 },
  myRecipeActions: { flexDirection: 'row' },

  // Form screen
  formLabel: { fontSize: 13, fontWeight: '700', color: DARK, marginBottom: 6, marginTop: 4 },
  input: {
    backgroundColor: CARD_BG,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: DARK,
    marginBottom: 12,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  pickImageBtn: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 6,
  },
  pickImageBtnText: { fontWeight: '600', color: DARK, fontSize: 13 },
  orText: { textAlign: 'center', color: GRAY, fontSize: 11, marginBottom: 6 },
  formImagePreview: { width: '100%', height: 160, borderRadius: 10, marginBottom: 8, backgroundColor: '#EEE' },
  rowThree: { flexDirection: 'row', justifyContent: 'space-between' },
  rowThreeItem: { flex: 1, marginRight: 8 },
  saveBtn: {
    backgroundColor: ORANGE,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  saveBtnText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
});
