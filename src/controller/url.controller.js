import urlModel from "../models/url.model.js";
import { nanoid, urlAlphabet } from "nanoid";

export async function shortUrlController(req, res) {
  if (!req.body.url) return res.status(400).json({ error: "url is required" });
  const shortId = nanoid(8);
  await urlModel.create({
    shortId: shortId,
    redirectUrl: req.body.url,
    visitHistory: [],
  });

  return res.status(201).json({ id: shortId });
}

export async function redirectUrlController(req, res) {

  const { shortId } = req.params;
  const url = await urlModel.findOneAndUpdate(
    {
      shortId: shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
  );
  res.redirect(url.redirectUrl);

}

export async function getAnalyticsController(req, res) {
    const { shortId } = req.params;
  
    const result = await urlModel.findOne({
        shortId
    });
    if(!result) return res.status(404).json({error:"url not found"})
    return res.status(200).json({  
        totalClicks:result.visitHistory.length,
        analytics:result.visitHistory
        
    })
}
