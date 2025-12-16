// import Activity from "../models/Activity.js";

// export const createActivity = async (req, res) => {
//   try {
//     const {
//       title,
//       description,
//       address,
//       city,
//       region,
//       category,
//       subcategory,
//       price,
//       currency,
//       suitableFor,
//       contactPhone,
//       websiteLink,
//       googleMapLink,
//       instagram,
//       tiktok,
//       facebook,
//       organizerEmail,
//       organizerPhone,
//     } = req.body;

//     // uploaded images (if using multer or cloudinary)
//     const images = req.files?.map((file) => file.path) || [];

//     const activity = await Activity.create({
//       title,
//       description,
//       address,
//       city,
//       region,
//       category,
//       subcategory,
//       price,
//       currency,
//       suitableFor,
//       contactPhone,
//       websiteLink,
//       googleMapLink,
//       instagram,
//       tiktok,
//       facebook,
//       organizerEmail,
//       organizerPhone,
//       images,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Activity proposed successfully",
//       activity,
//     });
//   } catch (error) {
//     return res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// import Activity from "../models/Activity.js";

// // Existing createActivity stays the same
// export const createActivity = async (req, res) => {
//   try {
//     const {
//       title,
//       description,
//       address,
//       city,
//       region,
//       category,
//       subcategory,
//       price,
//       currency,
//       suitableFor,
//       contactPhone,
//       websiteLink,
//       googleMapLink,
//       instagram,
//       tiktok,
//       facebook,
//       organizerEmail,
//       organizerPhone,
//     } = req.body;

//     const images = req.files?.map((file) => file.path) || [];

//     const activity = await Activity.create({
//       title,
//       description,
//       address,
//       city,
//       region,
//       category,
//       subcategory,
//       price,
//       currency,
//       suitableFor,
//       contactPhone,
//       websiteLink,
//       googleMapLink,
//       instagram,
//       tiktok,
//       facebook,
//       organizerEmail,
//       organizerPhone,
//       images,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Activity proposed successfully",
//       activity,
//     });
//   } catch (error) {
//     return res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // NEW controller function to fetch all activities
// export const getActivities = async (req, res) => {
//   try {
//     const activities = await Activity.find().sort({ createdAt: -1 }); // newest first
//     return res.status(200).json({
//       success: true,
//       activities,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// import Activity from "../models/Activity.js";

// // Helper to convert image paths to full URLs
// const getImageUrls = (req, files) => {
//   if (!files || files.length === 0) return [];
//   return files.map(file => {
//     // If the file is already a full URL, just return it
//     if (file.startsWith("http")) return file;
//     // Otherwise, construct full URL
//     return `${req.protocol}://${req.get("host")}/uploads/${file.filename || file}`;
//   });
// };

// // CREATE ACTIVITY
// export const createActivity = async (req, res) => {
//   try {
//     const { title, description, address, city, region, category, subcategory, price, currency, suitableFor, contactPhone, websiteLink, googleMapLink, instagram, tiktok, facebook, organizerEmail, organizerPhone } = req.body;

//     const images = getImageUrls(req, req.files?.map(file => file.path) || []);

//     const activity = await Activity.create({
//       title, description, address, city, region, category, subcategory, price, currency, suitableFor,
//       contactPhone, websiteLink, googleMapLink, instagram, tiktok, facebook, organizerEmail, organizerPhone,
//       images,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Activity created successfully",
//       activity,
//     });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// // GET ACTIVITIES
// export const getActivities = async (req, res) => {
//   try {
//     const activities = await Activity.find().sort({ createdAt: -1 });

//     // Map images to full URLs
//     const activitiesWithImages = activities.map(activity => ({
//       ...activity.toObject(),
//       images: getImageUrls(req, activity.images),
//     }));

//     res.status(200).json({ success: true, activities: activitiesWithImages });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
import Activity from "../models/Activity.js";

// Helper to convert image paths to full URLs
const getImageUrls = (req, files) => {
  if (!files || files.length === 0) return [];

  return files.map(file => {
    // If the file is already a full URL, just return it
    if (file.startsWith("http")) return file;

    // Remove leading "uploads/" if already present
    const filename = file.replace(/^uploads\//, "");
    return `${req.protocol}://${req.get("host")}/uploads/${filename}`;
  });
};

// CREATE ACTIVITY
export const createActivity = async (req, res) => {
  try {
    const {
      title, description, address, city, region, category, subcategory,
      price, currency, suitableFor, contactPhone, websiteLink, googleMapLink,
      instagram, tiktok, facebook, organizerEmail, organizerPhone
    } = req.body;

    // Use uploaded files if any
    const images = getImageUrls(req, req.files?.map(file => file.filename) || []);

    const activity = await Activity.create({
      title, description, address, city, region, category, subcategory,
      price, currency, suitableFor, contactPhone, websiteLink, googleMapLink,
      instagram, tiktok, facebook, organizerEmail, organizerPhone,
      images,
      createdBy: req.user.id, // ✅ Save the user ID
    });

    res.status(201).json({
      success: true,
      message: "Activity created successfully",
      activity,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET ACTIVITIES
export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });

    // Map images to full URLs
    const activitiesWithImages = activities.map(activity => ({
      ...activity.toObject(),
      images: getImageUrls(req, activity.images),
    }));

    res.status(200).json({ success: true, activities: activitiesWithImages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
