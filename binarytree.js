import { mergeSort } from './mergesort.js';

class Node {
	constructor(data) {
		this.data = data;
		this.left = null;
		this.right = null;
	}
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
	if (node === null) {
		return;
	}
	if (node.right !== null) {
		prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
	}
	console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
	if (node.left !== null) {
		prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
	}
};

class Tree {
	constructor(array) {
		this.root = this.buildTree(array);
	}

	/**
	 * Turns an array of data into a balanced binary tree
	 * @param {Array} array - an array of unsorted data
	 * @returns {Node} - the root node of the balanced binary tree
	 * @ref https://www.geeksforgeeks.org/dsa/sorted-array-to-balanced-bst/
	 */
	buildTree = (array) => {
		// first sort the array
		let sortedArray = mergeSort(array);

		// take sorted array and create Nodes
		let toBST = (sortedArr, start, end) => {
			// base case
			if (start > end) return null;

			// find the middle element, make it the root
			let midIndex = start + Math.floor((end - start) / 2);
			let root = new Node(sortedArr[midIndex]);

			// repeat process for left and right side of middle
			root.left = toBST(sortedArr, start, midIndex - 1);
			root.right = toBST(sortedArr, midIndex + 1, end);

			return root;
		};

		return toBST(sortedArray, 0, sortedArray.length - 1);
	};

	/**
	 * Insert node with given value into the Tree
	 * @param {number} value - value property of the new node
	 * @returns {Node} - the root node of the balanced binary tree
	 * @ref https://www.geeksforgeeks.org/dsa/insertion-in-binary-search-tree/
	 */
	insert = (value) => {
		// set our cursor to the root of our tree to start
		let cursor = this.root;

		let insertNode = (cursor, value) => {
			// base case
			if (cursor === null) return new Node(value);

			if (value < cursor.data) {
				cursor.left = insertNode(cursor.left, value);
			} else {
				cursor.right = insertNode(cursor.right, value);
			}

			return cursor;
		};

		return insertNode(cursor, value);
	};

	/**
	 * Get inorder successor (the smallest value in its right subtree)
	 * @param {Node} cur - the Node from which to get inorder successor of
	 */
	getSuccessor = (cur) => {
		// enter the right subtree
		cur = cur.right;

		// find the smallest value (by going left down the tree)
		while (cur !== null && cur.left !== null) {
			cur = cur.left;
		}

		// we found it
		return cur;
	};

	/**
	 * Delete node with given value from the Tree
	 * @param {number} value - data property of node we are deleting
	 * @returns {Node} - the root node of the balanced binary tree
	 * @ref https://www.geeksforgeeks.org/dsa/deletion-in-binary-search-tree/
	 */
	deleteItem = (value) => {
		// set our cursor to the root of our tree to start
		let cursor = this.root;

		let deleteNode = (cursor, value) => {
			// base case
			if (cursor === null) return cursor;

			// traverse down the Tree to look for value
			if (cursor.data > value) {
				// go left
				cursor.left = deleteNode(cursor.left, value);
			} else if (cursor.data < value) {
				// go right
				cursor.right = deleteNode(cursor.right, value);
			} else {
				// we found the node to delete
				// check to see if it has children

				// if it has 0 or 1 children
				// either return null or the 1 child
				// this connects the parent node to the only child (thus deleting the current node)
				// or null if it doesn't exist

				if (cursor.left === null) {
					return cursor.right;
				}
				if (cursor.right === null) {
					return cursor.left;
				}

				// if it has 2 children
				// get node with smallest value in right subtree
				let successor = this.getSuccessor(cursor);
				// swap the two values
				cursor.data = successor.data;
				// delete
				cursor.right = deleteNode(cursor.right, successor.data);
			}

			return cursor;
		};

		return deleteNode(cursor, value);
	};

	/**
	 * Return the node with the given value
	 * @param {number} value - data property of node we are looking for
	 * @return {Node} - node that contains the given value
	 */
	find = (value) => {
		let search = (currNode, value) => {
			if (currNode === null) return null;
			//base case
			if (currNode.data == value) return currNode;

			if (currNode.data > value) {
				return search(currNode.left, value);
			} else {
				return search(currNode.right, value);
			}
		};

		return search(this.root, value);
	};

	/**
	 * Traverse the tree and call the callback on each node
	 * Breadth-First Search (BFS), FIFO queue, layer-by-layer
	 * @param {function} callback - a function called on each node
	 * @ref https://www.codecademy.com/article/bfs-vs-dfs
	 */
	levelOrderForEach = (callback) => {
		if (!callback) {
			throw Error('a callback is required!');
		}

		let queue = [];

		// add root node to queue
		queue.push(this.root);
		let currNode = queue.shift();

		while (currNode !== null) {
			callback(currNode);

			if (currNode.left) {
				queue.push(currNode.left);
			}
			if (currNode.right) {
				queue.push(currNode.right);
			}

			if (queue.length > 0) {
				currNode = queue.shift();
			} else {
				currNode = null;
			}
		}
	};

	/**
	 * Traverse the Tree and call the callback on each node
	 * Depth-First Search (DFS)
	 * Inorder traversal = left, root, right
	 * The traversal order is also a sorted array of values in tree
	 * @param {function} callback
	 */
	inOrderForEach = (callback) => {
		if (!callback) {
			throw Error('a callback is required!');
		}

		let inorder = (root) => {
			//base case
			if (root === null) return;

			inorder(root.left);
			callback(root);
			inorder(root.right);
		};

		inorder(this.root);
	};

	/**
	 * Traverse the Tree and call the callback on each node
	 * Depth-First Seach (DFS)
	 * preorder traversal - root, left, right
	 * @param {function} callback
	 */
	preOrderForEach = (callback) => {
		if (!callback) {
			throw Error('a callback is required!');
		}

		let preorder = (root) => {
			//base case
			if (root === null) return;

			callback(root);
			preorder(root.left);
			preorder(root.right);
		};

		preorder(this.root);
	};

	/**
	 * Traverse the Tree and call the callback on each node
	 * Depth-First Search
	 * postorder traversal - left, right, root
	 * @param {function} callback
	 */
	postOrderForEach = (callback) => {
		if (!callback) {
			throw Error('a callback is required!');
		}

		let postorder = (root) => {
			if (root === null) return;

			postorder(root.left);
			postorder(root.right);
			callback(root);
		};

		postorder(this.root);
	};

	/**
	 * Get the height of the node containing the given value
	 * Height is the max number of edges between this node and a leaf node
	 * An edge is the line that connects two nodes
	 * Returns null if value isn't found in the tree
	 * @param {number} value - data property of node
	 * @ref https://www.geeksforgeeks.org/dsa/height-and-depth-of-a-node-in-a-binary-tree/
	 */
	height = (value) => {
		// first we find the node
		let thisNode = this.find(value);

		if (thisNode === null) return null;

		// height is node count - 1, so we start with -1 and add to it
		let height = { value: -1 };

		// count nodes to leaf node
		let countnodes = (root, value, height) => {
			// base case
			if (root === null) return -1;

			// max height of left and right subtree
			let leftHeight = countnodes(root.left, value, height);
			let rightHeight = countnodes(root.right, value, height);

			// get height of current node
			let h = Math.max(leftHeight, rightHeight) + 1;

			// update height if this node has the value
			if (root.data === value) {
				height.value = h;
			}

			return h;
		};

		countnodes(this.root, value, height);
		return height.value;
	};

	/**
	 * Get the depth of the node containing the given value
	 * Depth is the number of edges between this node to the root node
	 * An edge is the line that connects two nodes
	 * Returns null if value isn't found in tree
	 * @param {number} value - data property of node
	 */
	depth = (value) => {
		// find the node
		let thisNode = this.find(value);

		if (thisNode === null) return null;

		let depth = { value: -1 };

		let countnodes = (node, value, depth) => {
			//base case
			if (node === null) return -1;

			//check left subtree for node
			let left = countnodes(node.left, value, depth);

			//check right subtree for node
			let right = countnodes(node.right, value, depth);

			// add 1 to depth if node is found or is in either subtree
			if (node.data === value) {
				return depth.value + 1;
			} else if (left >= 0) {
				return left + 1;
			} else if (right >= 0) {
				return right + 1;
			}

			return depth.value;
		};

		return countnodes(this.root, value, depth);
	};

	/**
	 * Checks if the tree is balanced:
	 * Height diff btwn left & right subtrees is <= 1 &
	 * Both left & right subtrees are balanced
	 * @returns {boolean} - whether tree is balanced or not
	 */
	isBalanced = () => {
		let checkBal = (node) => {
			//base case
			if (node === null || node.right === null || node.left === null)
				return true;

			// get height of left and right subtree
			let leftHeight = this.height(node.left.data);
			let rightHeight = this.height(node.right.data);

			let diff = Math.abs(leftHeight - rightHeight);

			if (diff > 1) return false;

			return checkBal(node.left) && checkBal(node.right);
		};

		return checkBal(this.root);
	};

	/**
	 * reblances an unbalanced tree
	 */
	rebalance = () => {
		// gather nodes and put into array
		let array = [];
		this.inOrderForEach((x) => array.push(x.data));

		// rebuild tree
		this.root = this.buildTree(array);
	};
}

let tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
prettyPrint(tree.root);
console.log(`Balanced? ${tree.isBalanced()}`);
console.log(
	`Level order: ${tree.levelOrderForEach((x) => console.log(x.data))}`
);
console.log(`Preorder: ${tree.preOrderForEach((x) => console.log(x.data))}`);
console.log(`Postorder: ${tree.postOrderForEach((x) => console.log(x.data))}`);
console.log(`Inorder: ${tree.inOrderForEach((x) => console.log(x.data))}`);
tree.insert(100);
tree.insert(120);
tree.insert(130);
tree.insert(140);
tree.insert(150);
tree.insert(160);
prettyPrint(tree.root);
console.log(`Balanced? ${tree.isBalanced()}`);
tree.rebalance();
prettyPrint(tree.root);
console.log(`Balanced? ${tree.isBalanced()}`);
