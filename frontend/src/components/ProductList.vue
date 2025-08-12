<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Product List</h1>
    
    <div class="mb-4 flex justify-between items-center">
      <button 
        @click="showAddForm = true" 
        class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
      >
        Add New Product
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="text-center py-4">
      <p class="text-gray-600">Loading products...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      <p>{{ error }}</p>
    </div>

    <!-- Products table -->
    <div v-else class="overflow-x-auto">
      <table class="min-w-full bg-white border border-gray-200">
        <thead>
          <tr>
            <th class="py-2 px-4 border-b text-left">ID</th>
            <th class="py-2 px-4 border-b text-left">Name</th>
            <th class="py-2 px-4 border-b text-left">Price</th>
            <th class="py-2 px-4 border-b text-left">Stock</th>
            <th class="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id" class="hover:bg-gray-50">
            <td class="py-2 px-4 border-b">{{ product.id }}</td>
            <td class="py-2 px-4 border-b">{{ product.name }}</td>
            <td class="py-2 px-4 border-b">Rp. {{ product.price }}</td>
            <td class="py-2 px-4 border-b">{{ product.stock }}</td>
            <td class="py-2 px-4 border-b">
              <button 
                @click="viewProductDetails(product)" 
                class="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline mr-2"
              >
                Detail
              </button>
              <button 
                @click="editProduct(product)" 
                class="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline mr-2"
              >
                Edit
              </button>
              <button 
                @click="deleteProduct(product.id)" 
                class="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline"
              >
                Delete
              </button>
            </td>
          </tr>
          <tr v-if="products.length === 0">
            <td colspan="5" class="py-4 text-center text-gray-500">No products found</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add Product Form Modal -->
    <div v-if="showAddForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Add New Product</h2>
        
        <form @submit.prevent="addProduct">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="name">Name</label>
            <input 
              v-model="newProduct.name" 
              type="text" 
              id="name" 
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.name" class="text-red-500 text-xs mt-1">{{ validationErrors.name }}</p>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="price">Price</label>
            <input 
              v-model="newProduct.price" 
              type="number" 
              id="price" 
              step="0.01" 
              min="0.01"
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.price" class="text-red-500 text-xs mt-1">{{ validationErrors.price }}</p>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="stock">Stock</label>
            <input 
              v-model="newProduct.stock" 
              type="number" 
              id="stock" 
              min="0"
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.stock" class="text-red-500 text-xs mt-1">{{ validationErrors.stock }}</p>
          </div>
          
          <div class="flex items-center justify-between">
            <button 
              type="submit" 
              class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Save Product
            </button>
            <button 
              type="button" 
              @click="showAddForm = false" 
              class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Edit Product Form Modal -->
    <div v-if="showEditForm" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Edit Product</h2>
        
        <form @submit.prevent="updateProduct">
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="edit-name">Name</label>
            <input 
              v-model="editingProduct.name" 
              type="text" 
              id="edit-name" 
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.name" class="text-red-500 text-xs mt-1">{{ validationErrors.name }}</p>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="edit-price">Price</label>
            <input 
              v-model="editingProduct.price" 
              type="number" 
              id="edit-price" 
              step="0.01" 
              min="0.01"
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.price" class="text-red-500 text-xs mt-1">{{ validationErrors.price }}</p>
          </div>
          
          <div class="mb-4">
            <label class="block text-gray-700 text-sm font-bold mb-2" for="edit-stock">Stock</label>
            <input 
              v-model="editingProduct.stock" 
              type="number" 
              id="edit-stock" 
              min="0"
              class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            >
            <p v-if="validationErrors.stock" class="text-red-500 text-xs mt-1">{{ validationErrors.stock }}</p>
          </div>
          
          <div class="flex items-center justify-between">
            <button 
              type="submit" 
              class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Update Product
            </button>
            <button 
              type="button" 
              @click="showEditForm = false" 
              class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Product Detail Modal -->
    <div v-if="showDetailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Product Details</h2>
        
        <div class="mb-6">
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">ID:</div>
            <div class="col-span-2">{{ detailProduct.id }}</div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">Name:</div>
            <div class="col-span-2">{{ detailProduct.name }}</div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">Price:</div>
            <div class="col-span-2">Rp. {{ detailProduct.price }}</div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">Stock:</div>
            <div class="col-span-2">{{ detailProduct.stock }}</div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">Created:</div>
            <div class="col-span-2">{{ formatDate(detailProduct.created_at) }}</div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 mb-2">
            <div class="font-bold text-gray-700">Updated:</div>
            <div class="col-span-2">{{ formatDate(detailProduct.updated_at) }}</div>
          </div>
        </div>
        
        <div class="flex justify-end">
          <button 
            type="button" 
            @click="showDetailModal = false" 
            class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import api from '../services/api';

export default {
  name: 'ProductList',
  setup() {
    const products = ref([]);
    const loading = ref(true);
    const error = ref(null);
    const showAddForm = ref(false);
    const showEditForm = ref(false);
    const showDetailModal = ref(false);
    const newProduct = ref({
      name: '',
      price: '',
      stock: ''
    });
    const editingProduct = ref({
      id: null,
      name: '',
      price: '',
      stock: ''
    });
    const detailProduct = ref({
      id: null,
      name: '',
      price: '',
      stock: '',
      created_at: null,
      updated_at: null
    });
    const validationErrors = ref({});

    // Fetch all products
    const fetchProducts = async () => {
      try {
        loading.value = true;
        error.value = null;
        products.value = await api.getProducts();
      } catch (err) {
        error.value = 'Failed to load products. Please try again.';
        console.error(err);
      } finally {
        loading.value = false;
      }
    };

    // Add new product
    const addProduct = async () => {
      // Reset validation errors
      validationErrors.value = {};
      
      // Validate form
      if (!newProduct.value.name) {
        validationErrors.value.name = 'Product name is required';
      }
      
      if (!newProduct.value.price || parseFloat(newProduct.value.price) <= 0) {
        validationErrors.value.price = 'Price must be a positive number';
      }
      
      if (newProduct.value.stock === '' || parseInt(newProduct.value.stock) < 0) {
        validationErrors.value.stock = 'Stock must be a positive number';
      }
      
      // If there are validation errors, don't submit
      if (Object.keys(validationErrors.value).length > 0) {
        return;
      }
      
      try {
        // Convert string values to numbers
        const productToAdd = {
          name: newProduct.value.name,
          price: parseFloat(newProduct.value.price),
          stock: parseInt(newProduct.value.stock),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        await api.createProduct(productToAdd);
        await fetchProducts(); // Refresh the list
        
        // Reset form and close modal
        newProduct.value = { name: '', price: '', stock: '' };
        showAddForm.value = false;
      } catch (err) {
        if (err.response && err.response.data && err.response.data.errors) {
          // Handle validation errors from the server
          err.response.data.errors.forEach(error => {
            if (error.param === 'name') validationErrors.value.name = error.msg;
            if (error.param === 'price') validationErrors.value.price = error.msg;
            if (error.param === 'stock') validationErrors.value.stock = error.msg;
          });
        } else {
          error.value = 'Failed to add product. Please try again.';
        }
        console.error(err);
      }
    };

    // Edit product
    const editProduct = (product) => {
      // Clone the product to avoid direct mutation
      editingProduct.value = {
        id: product.id,
        name: product.name,
        price: product.price,
        stock: product.stock,
        updatedAt: new Date().toISOString()
      };
      showEditForm.value = true;
      validationErrors.value = {};
    };

    // Update product
    const updateProduct = async () => {
      // Reset validation errors
      validationErrors.value = {};
      
      // Validate form
      if (!editingProduct.value.name) {
        validationErrors.value.name = 'Product name is required';
      }
      
      if (!editingProduct.value.price || parseFloat(editingProduct.value.price) <= 0) {
        validationErrors.value.price = 'Price must be a positive number';
      }
      
      if (editingProduct.value.stock === '' || parseInt(editingProduct.value.stock) < 0) {
        validationErrors.value.stock = 'Stock must be a positive number';
      }
      
      // If there are validation errors, don't submit
      if (Object.keys(validationErrors.value).length > 0) {
        return;
      }
      
      try {
        // Convert string values to numbers if needed
        const productToUpdate = {
          name: editingProduct.value.name,
          price: parseFloat(editingProduct.value.price),
          stock: parseInt(editingProduct.value.stock),
          updatedAt: new Date().toISOString()
        };
        
        await api.updateProduct(editingProduct.value.id, productToUpdate);
        await fetchProducts(); // Refresh the list
        
        // Close modal
        showEditForm.value = false;
      } catch (err) {
        if (err.response && err.response.data && err.response.data.errors) {
          // Handle validation errors from the server
          err.response.data.errors.forEach(error => {
            if (error.param === 'name') validationErrors.value.name = error.msg;
            if (error.param === 'price') validationErrors.value.price = error.msg;
            if (error.param === 'stock') validationErrors.value.stock = error.msg;
          });
        } else {
          error.value = 'Failed to update product. Please try again.';
        }
        console.error(err);
      }
    };

    // Delete product
    const deleteProduct = async (id) => {
      if (!confirm('Are you sure you want to delete this product?')) return;
      
      try {
        await api.deleteProduct(id);
        await fetchProducts(); // Refresh the list
      } catch (err) {
        error.value = 'Failed to delete product. Please try again.';
        console.error(err);
      }
    };

    // Load products when component mounts
    onMounted(fetchProducts);

    // Format date for display
    const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      const date = new Date(dateString);
      return date.toLocaleString();
    };

    // View product details
    const viewProductDetails = (product) => {
      detailProduct.value = { ...product };
      showDetailModal.value = true;
    };

    return {
      products,
      loading,
      error,
      showAddForm,
      showEditForm,
      showDetailModal,
      newProduct,
      editingProduct,
      detailProduct,
      validationErrors,
      addProduct,
      editProduct,
      updateProduct,
      deleteProduct,
      viewProductDetails,
      formatDate
    };
  }
};
</script>