export const validateProduct = (req, res, next) => {
    const { name, price, image, description, category } = req.body;
  
    if (typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ message: "Name must be a non-empty string" });
    }
  
    if (typeof price !== "number" || price <= 0) {
      return res
        .status(400)
        .json({ message: "Price must be a number greater than 0" });
    }
  
    if (typeof image !== "string" || image.trim() === "") {
      return res
        .status(400)
        .json({ message: "Image must be a non-empty string" });
    }
  
    if (typeof description !== "string" || description.trim().length < 10) {
      return res
        .status(400)
        .json({ message: "Description must be at least 10 characters" });
    }
  
    if (typeof category !== "string" || category.trim() === "") {
      return res
        .status(400)
        .json({ message: "Category must be a non-empty string" });
    }
  
    next();
  };
  