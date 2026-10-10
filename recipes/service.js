import recipe from './model.js';
import { createAppError } from '../middlewares/error.middleware.js';
import { saveFile, deleteFile, getPublicIdFromUrl } from '../file/upload.js';


const parseRecipeFormData = (body, file) => {
    const recipeData = { ...body };


    if (typeof recipeData.ingredients === 'string') recipeData.ingredients = JSON.parse(recipeData.ingredients);
    if (typeof recipeData.steps === 'string') recipeData.steps = JSON.parse(recipeData.steps);
    if (typeof recipeData.keyWords === 'string') recipeData.keyWords = JSON.parse(recipeData.keyWords);
    if (typeof recipeData.whatProtein === 'string') recipeData.whatProtein = JSON.parse(recipeData.whatProtein);

    recipeData.containsProtein = recipeData.containsProtein === 'true';
    recipeData.containsFiber = recipeData.containsFiber === 'true';

    return recipeData;
};

export const recipeService = {
    async getAllRecipes() {
        return await recipe.find();
    },

    async getRecipeById(id) {
        const foundRecipe = await recipe.findById(id);
        if (!foundRecipe) {
            throw createAppError("Рецепт с указанным ID не найден", 404);
        }
        return foundRecipe;
    },

    async createRecipe(body, files) {
        console.log("=== СЕРВИС: СОХРАНЕНИЕ РЕЦЕПТА ===");
        const recipeData = parseRecipeFormData(body);

        const imageFile = files && files.length > 0 ? files[0] : null;
        if (imageFile) {
            console.log(`📸 Загрузка нового файла (${imageFile.originalname}) в Cloudinary...`);
            recipeData.imgSource = await saveFile(imageFile);
        } else {
            console.warn("⚠️ Картинка отсутствует при создании рецепта!");
        }

        return await recipe.create(recipeData);
    },

    async updateRecipe(id, body, files) {
        console.log("=== СЕРВИС: РЕДАКТИРОВАНИЕ РЕЦЕПТА ===");
        const updateData = parseRecipeFormData(body);

        const existingRecipe = await this.getRecipeById(id);

        const newImageFile = files && files.length > 0 ? files[0] : null;
        if (newImageFile) {
            console.log("🔄 Замена картинки. Удаление старой из Cloudinary...");
            if (existingRecipe.imgSource) {
                const oldPublicId = getPublicIdFromUrl(existingRecipe.imgSource);
                if (oldPublicId) await deleteFile(oldPublicId);
            }
            updateData.imgSource = await saveFile(newImageFile);
        }

        return await recipe.findByIdAndUpdate(
            id, 
            updateData, 
            { returnDocument: 'after', runValidators: true }
        );
    },

    async removeRecipe(id) {
        const foundRecipe = await this.getRecipeById(id);

        if (foundRecipe.imgSource) {
            const publicId = getPublicIdFromUrl(foundRecipe.imgSource);
            if (publicId) {
                await deleteFile(publicId);
            }
        }

        await recipe.findByIdAndDelete(id);
        return true;
    }
};
